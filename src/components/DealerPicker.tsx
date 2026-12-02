import { useState } from "react"

type DealerPickerProps = {
    players : string[]
    dealer : string | null
    updater: (player: string) => void
}

export const DealerPicker: React.FC<DealerPickerProps> = ({ players, updater }) => {
    const [dealerSelected, setDealerSelected] = useState("");

    return (
        <>
        <div
            className="flex gap-5 justify-center"
        >
            {players.map((p) => {
                let isSelected = dealerSelected === p;

                return (
                    <button
                        className={`btn ${isSelected ? "btn-primary" : ""}`}
                        onClick={() => setDealerSelected(p)}
                        key={p}
                    >
                        {p}
                    </button>
                )
            })}
        </div>
        <button
            className="btn mt-5"
            disabled={!dealerSelected}
            onClick={() => updater(dealerSelected)}
        >
            Start Game
        </button>
        </>
    )
}