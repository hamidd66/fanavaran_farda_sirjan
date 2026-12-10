import { Lottie } from "lottie-react"

function PageLoader() {
    return (
        <div className="d-flex justify-content-center align-items-center" style={{ height: "calc(100dvh - 80px)" }}>
            <Lottie
                src="/lotties/pageLoader.json"
                background="transparent"
                speed="1"
                style={{ width: '50%', height: '50%' }}
                loop
                autoplay
            />
        </div>
    )
}

export default PageLoader