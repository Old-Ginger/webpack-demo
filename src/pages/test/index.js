import
React, {
    useState,
    useEffect,
    useRef
} from "react"
import './index.css'
import request from "../../../utils/request"

const Test = () => {
    const [listData, setListData] = useState([{ name: '列表项0' }, { name: '列表项1' }, { name: '列表项2' }, { name: '列表项3' }, { name: '列表项4' }])
    const [loading, setLoading] = useState(false)
    const [scrollPostion, setScrollPosition] = useState(0)
    const listRef = useRef(null)
    function handleRequestNextPage(scrollTop) {
        if (loading) {
            return
        }
        setLoading(true)
        setScrollPosition(scrollTop)
        setTimeout(() => {
            let newList = [...listData]
            for (let i = listData.length; i < listData.length + 5; i++) {
                newList.push({ name: `列表项${i}` })
            }
            console.log('正在加载中···');

            setListData(newList)
            setLoading(false)
        }, 500)
    }
    useEffect(() => {
        const el = listRef.current
        const handleScroll = () => {
            if (!el) {
                return;
            }
            const { scrollTop, scrollHeight, clientHeight } = el
            if (
                scrollHeight - scrollTop - clientHeight < 50 &&
                scrollTop != scrollPostion
                && !loading
            ) {
                handleRequestNextPage(scrollTop)
            }
        }
        if (el) {
            el.addEventListener('scroll', handleScroll)
        }
        return () => {
            if (el) {
                el.removeEventListener('scroll', handleScroll)
            }
        }
    }, [listData, loading, scrollPostion])


    useEffect(() => {
        // fetchData()
    }, [])

    async function fetchData() {
        const data = await request({
            url: '/test',
            method: 'GET'
        })
        console.log('data = ', data);

    }
    return (
        <div className="title">
            <div
                className="list_cntnr"
                ref={listRef}
            >
                {
                    listData.map((item, index) => {
                        return (
                            <div className="list_item" key={index}>
                                {item.name}
                            </div>
                        )
                    })
                }
                {loading && <div style={{ textAlign: 'center' }}>加载中...</div>}
            </div>
        </div>
    )
}
export default Test