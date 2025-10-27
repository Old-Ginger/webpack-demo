import React, { use, useEffect, useState } from "react"
import request from "../../../utils/request"
import useSimpleForm from "../../components/useForm"
import BlogFoot from "../../components/blogFoot"
import './index.css'
import { respCode } from '../../../utils/constant'
import { formDate } from "../../../utils/common"
import { useNavigate } from "react-router-dom"
import { set } from "mobx"
const Blogs = () => {
    const [lastBlogId, setLastBlogId] = useState(1);
    const [page, setPage] = useState(1)
    const [pageSize, setPageSize] = useState(10)
    const [blogList, setBlogList] = useState([])
    const [ifHover, setIfHover] = useState()
    const [privacy_level, setPrivacyLevel] = useState(0)
    const navigate = useNavigate()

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

    const handleJumpUserSpace = (userId) => {
        console.log('userId', userId);
        navigate(`/user/${userId}`)
        // window.location.href = `/user/${userId}`
    }

    const handleFollowInfo = (userId) => {
        console.log('follow userId', userId);
        // request({
        //     url: '/server/followUser',
        //     data: {
        //         follower_id: userId
        //     }
        // }).then((res) => {
        //     console.log('res = ', res);

        // })
        request({
            url: '/server/getFollowInfo',
            data: {
                user_id: userId
            }
        }).then(res => {
            console.log('follow res', res);
        }).catch(err => {
            console.log('follow err', err);
        })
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
                <select
                    name="privacy_level"
                    className="blog_select"
                    defaultValue={privacy_level}
                    {
                    ...register('privacy_level')
                    }
                >
                    <option value={0}>公开</option>
                    <option value={1}>好友可见</option>
                    <option value={2}>私密</option>
                </select>
                <button onClick={handleSubmit(handlePost)}>&nbsp;&nbsp;发布&nbsp;&nbsp;</button>
                {
                    blogList.length > 0 && blogList.map((item) => {
                        return (
                            <div className="blog_item" key={item.id}>
                                <div className="blog_item_left">
                                    <div
                                        key={item.id}
                                        className="blog_author_portrait"
                                        onMouseEnter={() => {
                                            setIfHover(item.id);
                                            console.log('mouse enter');
                                        }}
                                        onMouseLeave={() => {
                                            setIfHover('');
                                            console.log('mouse leave');
                                        }}
                                    >
                                        {
                                            (ifHover == item.id) && <div className="blog_author_hover">
                                                <div>{item.title}</div>
                                                <div onClick={() => handleFollowInfo(item.user_id)}>关注</div>
                                            </div>
                                        }
                                    </div>
                                </div>
                                <div className="blog_item_right">
                                    <div className="blog_item_head">
                                        <div
                                            className="blog_head_title"
                                            onClick={() => handleJumpUserSpace(item.user_id)}
                                        >{item.title}</div>
                                        <div className="blog_head_ts">{formDate(item.created_at)}</div>
                                    </div>
                                    <div className="blog_item_content">
                                        {item.content}
                                        {
                                            !!item.original_blog_id && <div className="share_blog">
                                                {item.original_blog_title}:&nbsp;&nbsp;
                                                {item.original_blog_content}&nbsp;&nbsp;
                                            </div>
                                        }
                                    </div>
                                    <div className="blog_item_foot">
                                        <BlogFoot
                                            blog_id={item.id}
                                            blog_favor={item.is_liked}
                                            blog_info={item}
                                        />
                                    </div>
                                </div>

                            </div>
                        )
                    })
                }
            </div>
            <div className="blog_right_col"></div>

        </div >
    )
}

export default Blogs