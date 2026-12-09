import { PencilIcon } from "./PencilIcon"

type PlayerInfoProps = {
    name : string
    score : number
    reverse : boolean
    isDealer : boolean
    onDrawerOpen : () => void
}

export const PlayerInfo : React.FC<PlayerInfoProps> = ({ name, score, reverse, isDealer, onDrawerOpen }) => {
    return (
        <div className="h-15">
            <h2 className={`card-title ${reverse ? "flex-row-reverse" : "flex-row"} justify-between`}>
                <span>{name}</span>
                <span className={`flex  ${reverse ? "flex-row-reverse" : "flex-row"}`}>
                    <button
                        type="button"
                        aria-label={`Edit ${name}`}
                        className="cursor-pointer px-2"
                        onClick={() => {
                            onDrawerOpen();
                        }}
                    >
                        <PencilIcon/>
                    </button>
                    {score}
                </span>
            </h2>
            {isDealer && (
                <div className={`flex flex-row ${reverse ? "justify-end" : "justify-start"}`}>
                    <div className="badge badge-accent text-xs p-1">Dealer</div>
                </div>
            )}
            
        </div>
    )
}