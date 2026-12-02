import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

import { type Turn, type GameResult, type TurnPhase, phaseMap, capitalize } from "./GameResults";

import { WinnerDialog } from "./components/WinnerDialog";
import { TurnInfo } from "./components/TurnInfo";
import { AdvanceButton } from "./components/AdvanceButton";
import { ScoreInput } from "./components/ScoreInput";
import { PlayerInfo } from "./components/PlayerInfo";
import { DealerPicker } from "./components/DealerPicker";

type PlayProps = {
    addNewGameResult: (r: GameResult) => void
    setTitle: (t: string) => void
    currentPlayers: string[]
}

export const Play: React.FC<PlayProps> = ({ addNewGameResult, setTitle, currentPlayers }) => {
    const WINNING_SCORE = 121;


    // 
    // react hooks
    //
    const [startTimeStamp] = useState(new Date().toISOString());
    const [turns, setTurns] = useState<Turn[]>([
        currentPlayers.map(
            p => ({
                player: p,
                play: 0,
            })
        )
    ]);
    const [phase, setPhase] = useState<TurnPhase>("play");
    const [dealer, setDealer] = useState<string | null>(null);

    useEffect(
        () => setTitle("Play"),
        []
    );

    const nav = useNavigate();

    // 
    // derived or calculated state and helper funcs
    // 
    const totals = currentPlayers.map(
        (_p, i) => turns.map(
            turn => turn[i]
        ).reduce(
            (acc, curr) => {
                return acc + curr.play + (curr.show ?? 0) + (curr.crib ?? 0)
            }, 0
        )
    );

    const winnerIndex = totals.findIndex(t => t >= WINNING_SCORE);
    const nextPhase = phaseMap[phase];
    const currentTurn = turns[turns.length -1];
    const subText = phase === "play" ? "Peg each point" : phase === 'show' ? `${currentPlayers.find(p => p !== dealer)} scores first` : phase === 'crib' ? `${dealer} scores the crib` : ""; 

    // disallow advancing turn if show phase AND not ALL scores set, or crib and not SOME score set
    const disableAdvance =
        (phase === "show" && !turns[turns.length - 1].every(ts => Object.hasOwn(ts, "show")))
        || (phase === "crib" && !turns[turns.length - 1].some(ts => Object.hasOwn(ts, "crib")))

    const declareWinner = (winner: string) => {
        addNewGameResult({
            winner: winner,
            players: currentPlayers,
            turns,
            start: startTimeStamp,
            end: new Date().toISOString()
        })
        nav(-2);
    }

    const pegForPlayer = (playerName: string) => {
        let updatedTurns = [...turns];
        let thisTurn = updatedTurns[updatedTurns.length - 1];
        let thisScore = thisTurn.find(t => t.player === playerName);
        if (thisScore) {
            thisScore.play += 1;
        }

        setTurns([...updatedTurns]);
    }

    const updatePlayerScoreThisTurn = (playerName: string, points: number) => {
        let updatedTurns = [...turns];
        let thisTurn = updatedTurns[updatedTurns.length - 1];
        let thisScore = thisTurn.find(t => t.player === playerName);
        if (thisScore) {
            thisScore[phase] = points;
        };

        setTurns([...updatedTurns]);
    }

    const incrementPhase = () => {
        setPhase(nextPhase)
    }

    const incrementTurn = () => {
        let newTurn = currentPlayers.map(p => {
            return {
                player: p,
                play: 0
            }
        });
        setTurns([...turns, newTurn])
        setDealer(currentPlayers.find(p => p !== dealer) ?? "");
    }

    // 
    // return jsx
    // 
    return (
        <>
        {!dealer ? (
            <div className="card card-xl shadow-sm lg:w-96 p-5 text-center mx-auto">
                <h2 className="my-5">Who deals first?</h2>
                <DealerPicker
                    players={currentPlayers}
                    dealer={dealer}
                    updater={(player : string) => setDealer(player)}
                />
            </div>
            ) : (
            <>
                <TurnInfo
                    num={turns.length}
                    phase={phase}
                    subText={subText}
                />
                <div className="flex justify-center lg:w-100 mx-auto">
                    {phase === "play" && currentPlayers.map((p, index) => {
                        return (
                            <div className="card w-96 bg-base-100 card-xl shadow-sm" key={p}>
                                <div className="card-body p-5">
                                    <PlayerInfo
                                        name={p}
                                        score={totals[index]}
                                        reverse={index > 0}
                                        isDealer={p === dealer}
                                    />
                                    <div className="justify-center card-actions">
                                        <button
                                            className="btn"
                                            onClick={() => pegForPlayer(p)}
                                        >
                                            Peg
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                    {phase === "show" && currentPlayers.map((p, index) => {
                        // dealer scores second - disable if dealer and no scores, or not deal and ANY scores, or BOTH players scored
                        let disableScoring = (p === dealer && !currentTurn.some(s => s.show != null)) 
                                        || (p !== dealer && currentTurn.some(s => s.show != null))
                                        || currentTurn.every(s => s.show != null);
                        return (
                            <div className="card w-96 bg-base-100 card-xl shadow-sm" key={p}>
                                <div className="card-body p-5">
                                    <PlayerInfo
                                        name={p}
                                        score={totals[index]}
                                        reverse={index > 0}
                                        isDealer={p === dealer}
                                    />
                                    <div className="justify-center card-actions gap-5">
                                        <ScoreInput
                                            disabled={disableScoring}
                                            updater={(score: number) => updatePlayerScoreThisTurn(p, score)}
                                        />
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                    {phase === 'crib' && currentPlayers.map( (p, index) => {
                        return (
                        <div className="card w-96 bg-base-100 card-xl shadow-sm" key={p}>
                                <div className="card-body p-5">
                                    <PlayerInfo
                                        name={p}
                                        score={totals[index]}
                                        reverse={index > 0}
                                        isDealer={p === dealer}
                                    />
                                    {dealer === p && (
                                        <div className="justify-center card-actions gap-5">
                                            <ScoreInput
                                                disabled={turns[turns.length - 1].some(
                                                    ts => ts.crib != null
                                                )}
                                                updater={(score: number) => updatePlayerScoreThisTurn(p, score)}
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>
                        )
                    })
                    }
                </div>
                <WinnerDialog
                    winner={currentPlayers[winnerIndex]}
                    callback={declareWinner}
                />
                <AdvanceButton
                    text={nextPhase === "play" ? "Next Turn" : `${capitalize(nextPhase)} Phase`}
                    disable={disableAdvance}
                    callback={() => {
                        if (phase === "crib") {
                            incrementTurn();
                        }
                        incrementPhase();
                    }}
                />
            </>
        )}
        </>
    )
}