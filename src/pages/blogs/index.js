import React, { useEffect, useState } from "react"
import request from "../../../utils/request"
import useSimpleForm from "../../components/useForm"
import './index.css'
import { respCode } from '../../../utils/constant'
import { formDate } from "../../../utils/common"
const Blogs = () => {
    const [lastBlogId, setLastBlogId] = useState(1);
    const [page, setPage] = useState(1)
    const [pageSize, setPageSize] = useState(10)
    const [blogList, setBlogList] = useState([])

    const {
        values,
        errors,
        register,
        handleSubmit,
        reset
    } = useSimpleForm({
        blog: ''
    })

    useEffect(() => {
        request({
            url: '/server/getBlogList',
            data: {
                lastBlogId,
                page,
                pageSize
            },
        }).then(res => {
            const { respCd, data } = res
            if (respCd === respCode.SUCCESS) {
                setBlogList(data || [])
            }
        }).catch(err => {
            console.log('err', err);
        })
    }, [])

    const handlePost = () => {
        console.log('posts', values);
        request({
            url: '/server/postBlog',
            data: {
                ...values,
                ts: Date.now(),
                lastBlogId,
                page,
                pageSize
            },
        }).then(res => {
            console.log('res', res);
        }).catch(err => {
            console.log('err', err);
        })

        reset()
    }


    return (
        <div className="blog_area">
            <div className="blog_left_col"></div>
            <div className="blog_mid_col">
                <textarea
                    name="blog"
                    {
                    ...register('blog', {
                        required: '内容不能为空',
                        min: { value: 0, message: '内容不能为空' }
                    })
                    }
                    className="blog_textarea"
                    placeholder="有什么新鲜事想分享给大家？"
                />
                <button onClick={handleSubmit(handlePost)}>&nbsp;&nbsp;发布&nbsp;&nbsp;</button>
                {
                    blogList.length > 0 && blogList.map((item) => {
                        return (
                            <div className="blog_item" key={item.id}>
                                {/* <div className="blog_item_user">
                                    <img className="blog_item_user_avatar" src={item.avatar} alt="avatar" />
                                    <span className="blog_item_user_name">{item.user}</span>
                                </div> */}
                                <div className="blog_item_content">{item.content}</div>
                                <div className="blog_item_ts">{formDate(item.created_at)}</div>
                            </div>
                        )
                    })
                }
            </div>
            <div className="blog_right_col"></div>

        </div>
    )
}

export default Blogs