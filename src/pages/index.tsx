import { PageCard } from "@/components/page-card"

export const IndexPage = () => {

    return (
        <div>
            <div className="md:grid grid-cols-4">
                <PageCard pageName="File System" url="/file-system"/>
            </div>
        </div>
    )
}