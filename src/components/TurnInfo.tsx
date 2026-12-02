import { capitalize, type TurnPhase } from "../GameResults"

type TurnInfoProps = {
    num : number
    phase : TurnPhase
    subText : string
}

export const TurnInfo : React.FC<TurnInfoProps> = ({ num, phase, subText}) => {
    return (
        <div className="text-center">
            <h2 className="text-xl">Turn {num}</h2>
            <p className="font-bold">{capitalize(phase)}</p>
            <p>{subText}</p>
        </div>
    )
}