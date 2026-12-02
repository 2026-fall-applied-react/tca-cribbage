import { useState } from "react"

type ScoreInputProps = {
    disabled : boolean
    updater : (score : number) => void
}

export const ScoreInput : React.FC<ScoreInputProps> = ({ disabled, updater }) => {
    const [score, setScore] = useState(0);

    return (
        <>
        <div className="join h-12">
            <input
                type="number"
                className="join-item text-center w-10"
                min="0"
                value={score}
                disabled={disabled}
                onChange={e => setScore(parseInt(e.target.value))}
            />
            <div className="flex flex-col h-auto">
                <button
                    className="btn h-6"
                    disabled={disabled}
                    onClick={() => setScore(score + 1)}
                >+</button>
                <button
                    className="btn h-6"
                    disabled={disabled}
                    onClick={() => setScore(Math.max(score -1, 0))}
                >-</button>
            </div>
        </div>
        <button
            className="btn join-item h-12 rounded-xl"
            disabled={disabled}
            onClick={() => {
                updater(score);
            }}
        >
            Score
        </button>
        </>

    )
}