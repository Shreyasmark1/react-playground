import { Link } from "react-router-dom"

type Props = {
    pageName: string,
    url: string
}

export const PageCard = ({pageName, url} : Props) => {

    return (
        <Link to={url} className="rounded-2xl border border-white p-15 aspect-video group-hover:underline" >
            <p className="hover:underline text-white">{pageName}</p>
        </Link>
    )
}