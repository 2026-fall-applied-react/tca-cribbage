import { useState } from "react"
import type { TurnPhase, TurnScore } from "../GameResults"
import { ScoreEditRow } from "./ScoreEditRow"

type EditableTurnProps = {
    turnScore : TurnScore
    turnIndex : number
    player : string
    updateTurnScore : (newScore : TurnScore) => void
    scoreBeingEdited : TurnScore | null
    setScoreBeingEdited : (score : TurnScore | null) => void
}

type EditableScore = {
    phase : TurnPhase
    score : number
    editing : boolean
}

export const EditableTurn : React.FC<EditableTurnProps> = ({ turnScore, turnIndex, player, updateTurnScore, setScoreBeingEdited, scoreBeingEdited }) => {
    const { play, show, crib } = turnScore;
    const [scoreInfo, setScoreInfo] = useState<EditableScore[]>(() => {
        const scores : EditableScore[] = [{
            phase: "play", score: play, editing: false
        }]

        if (show != null) scores.push({phase: "show", score: show, editing: false})
        if (crib != null) scores.push({phase: "crib", score: crib, editing: false})

        return scores
    })

    const updatePhaseScore = (phase : TurnPhase, newScore : number) => {
        setScoreInfo(
            scoreInfo.map( p => {
                return {
                    ...p,
                    score: p.phase === phase ? newScore : p.score
                }
            })
        )
        // endEdit();
        // setScoreBeingEdited(null)
    }

    const startEditForPhase = (phase : TurnPhase) => {
        setScoreInfo(scoreInfo.map( p => ({
            ...p,
            editing: p.phase === phase ? !p.editing : p.editing
        })))
        setScoreBeingEdited(turnScore);
    }

    const endEdit = () => {
        setScoreInfo(scoreInfo.map( p => ({
            ...p,
            editing: false
        })))
    }

    const cancelChange = (phase : TurnPhase) => {
        if (turnScore[phase] != null) {
            setScoreInfo(scoreInfo.map( p => {
                return {
                    ...p,
                    score: phase === p.phase && turnScore[phase] != null ? turnScore[phase] : p.score,
                    editing: false
                }
            }))
        }

        setScoreBeingEdited(null)
    }

    const createTurnScore = () => {
        let newTurnScore : TurnScore = {
            player,
            play: 0
        }

        for (let el of scoreInfo) {
            newTurnScore[el.phase] = el.score
        }

        return newTurnScore
    }

    return (
        <li className="text-lg">
            <div className="text-center font-bold mt-5">Turn {turnIndex + 1}</div>
            {scoreInfo.map( s => {
                return (
                    <ScoreEditRow
                        phase={s.phase}
                        score={s.score}
                        editing={s.editing}
                        updater={updatePhaseScore}
                        startEdit={startEditForPhase}
                        cancelChange={cancelChange}
                        updateTurns={() => {
                            updateTurnScore(createTurnScore());
                            endEdit();
                            setScoreBeingEdited(null);
                        }}
                        allowEditing={scoreBeingEdited === null || s.editing}
                    />
                )
            })}
            <hr />
        </li>
    )
}