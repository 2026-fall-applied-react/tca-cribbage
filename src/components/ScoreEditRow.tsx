import { capitalize, type TurnPhase } from "../GameResults"
import { PencilIcon } from "./PencilIcon"
import { CancelIcon } from "./CancelIcon"
import { CheckIcon } from "./CheckIcon"

type ScoreEditRowProps = {
    phase : TurnPhase
    score : number
    editing : boolean
    updater : (phase : TurnPhase, newScore : number) => void
    startEdit : (phase : TurnPhase) => void
    cancelChange : (phase : TurnPhase) => void
    updateTurns : () => void
    allowEditing : boolean
}

export const ScoreEditRow : React.FC<ScoreEditRowProps> = ({ phase, score, editing, updater, startEdit, cancelChange, updateTurns, allowEditing }) => {
    
    return (
        <div className="flex justify-between align-center w-full">
            <span className="text-lg" style={{display: "grid", placeContent: "center"}}>{capitalize(phase)}</span>
            <span className="flex flex-row">
                <div className="join h-13 w-20">
                    <input
                        type="number"
                        className="join-item text-center w-10 border-none"
                        value={score}
                        disabled={!editing}
                        onChange={e => updater(phase, parseInt(e.target.value))}
                    />
                    {editing && (
                        <div className="flex flex-col h-auto">
                            <button
                                className="btn h-6"
                                disabled={!editing}
                                onClick={() => updater(phase, score + 1)}
                            >+</button>
                            <button
                                className="btn h-6"
                                disabled={!editing}
                                onClick={() => updater(phase, Math.max(score -1, 0))}
                            >-</button>
                        </div>
                    )}
                </div>
                <div className="editButtons w-20 flex justify-end">
                    {allowEditing && (
                     <>
                        {!editing ? (
                            <button
                                onClick={() => 
                                    startEdit(phase)
                                }
                            >
                                <PencilIcon />
                            </button>
                        ) : (
                            <>  
                                <button
                                    onClick={() => {
                                        cancelChange(phase);
                                    }}
                                >
                                    <CancelIcon />
                                </button>
                                <button
                                    onClick={() => {
                                        updateTurns();
                                    }}
                                >
                                    <CheckIcon />
                                </button>
                            </>
                        )}
                     </>
                    )}
                </div>
            </span>
        </div>
    )
}