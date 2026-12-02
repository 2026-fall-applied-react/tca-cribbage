type PlayerInfoProps = {
    name : string
    score : number
    reverse : boolean
    isDealer : boolean
}

export const PlayerInfo : React.FC<PlayerInfoProps> = ({ name, score, reverse, isDealer }) => {
    return (
        <div className="h-15">
            <h2 className={`card-title flex-row${reverse ? "-reverse" : ""} justify-between`}>
                <span>{name}</span>
                <span>{score}</span>
            </h2>
            {isDealer && (
                <div className={`flex flex-row justify-${reverse ? "end" : "start"}`}>
                    <div className="badge badge-accent text-xs p-1">Dealer</div>
                </div>
            )}
        </div>
    )
}