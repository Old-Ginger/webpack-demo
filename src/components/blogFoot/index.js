import React, {
    useState
} from 'react';
import useSimpleForm from '../useForm';
import ic_comment from '../../assets/blogFoot/ic_comment.png';
import ic_favor from '../../assets/blogFoot/ic_favor.png';
import ic_active_favor from '../../assets/blogFoot/ic_active_favor.png';

import ic_share from '../../assets/blogFoot/ic_share.png';
import request from '../../../utils/request';
import './index.css';
import { comment } from 'postcss/lib/postcss';

const BlogFoot = ({ blog_id, blog_favor }) => {
    const [ifComment, setComment] = useState(false);
    const [ifShare, setShare] = useState(false);
    const [blogCommentList, setCommentList] = useState([]);
    const [blogFavorStatus, setBlogFavorStatus] = useState(blog_favor); //is_liked(1:已点赞，0:未点赞)

    const {
        values,
        errors,
        register,
        handleSubmit,
        reset
    } = useSimpleForm({
        comment: ''
    })

    const handleShare = () => {
        console.log('分享');
        request({
            url: '/server/postBlog',
            data: {
                // ...values,
                blog: values.comment,
                origin_blog_id: blog_id
            },
        }).then(res => {
            console.log('res', res);
        }).catch(err => {
            console.log('err', err);
        })
    }

    const handleComment = () => {
        console.log('评论');

        console.log('comments', values);
        request({
            url: '/server/commentBlog',
            data: {
                ...values,
                blog_id
            },
        }).then(res => {
            console.log('res', res);
        }).catch(err => {
            console.log('err', err);
        })
    }

    const handleCommentList = () => {
        request({
            url: '/server/blogCommentList',
            data: {
                blog_id,
                pageSize: 10,
            },
        }).then(res => {
            const { data } = res;
            console.log('data = ', data);

            if (res.respCd === '000000') {
                setCommentList(data || [])
            }
            console.log('res', res);
        }).catch(err => {
            console.log('err', err);
        })
    }

    const handleFavor = () => {
        if (blogFavorStatus === 1) {
            setBlogFavorStatus(0);
            request({
                url: '/server/unfavorBlog',
                data: {
                    blog_id
                },
            })
        } else {
            setBlogFavorStatus(1);
            request({
                url: '/server/favorBlog',
                data: {
                    blog_id
                },
            })
        }

    }

    return (
        <div>
            <div className="blog_foot" key={blog_id}>
                <div
                    className='blog_foot_icon'
                    onClick={() => {
                        setShare(!ifShare);
                        setComment(false);
                    }}
                >
                    <img src={ic_share} alt="share" loading='lazy' />
                    <span>分享</span>
                </div>
                <div
                    className='blog_foot_icon'
                    onClick={() => {
                        setComment(!ifComment);
                        setShare(false);
                        handleCommentList();
                    }}
                >
                    <img src={ic_comment} alt="comment" loading='lazy' />
                    <span>评论</span>
                </div>
                <div
                    className='blog_foot_icon'
                    onClick={handleFavor}
                >
                    <img
                        src={blogFavorStatus == 0 ? ic_favor : ic_active_favor}
                        alt="favor"
                        loading='lazy'
                    />
                    <span>点赞</span>
                </div>

            </div >
            {
                (ifComment || ifShare) && (
                    <div>
                        <div className='blog_foot_comment'>
                            <textarea
                                name="comment"
                                className="blog_foot_comment_textarea"
                                placeholder="写下你的评论..."
                                {
                                ...register('comment', {
                                    required: '评论不能为空',
                                    min: { value: 0, message: '评论不能为空' }
                                })
                                }
                            />
                            <div
                                onClick={handleSubmit(ifComment ? handleComment : ifShare ? handleShare : () => { })}
                                className='blog_foot_comment_btn'>
                                &nbsp;&nbsp;{
                                    ifComment ? '评论' : ifShare ? '转发' : ''
                                }&nbsp;&nbsp;
                            </div>
                        </div>
                        <div>
                            {
                                ifComment && blogCommentList.length > 0 && blogCommentList.map((item) => {
                                    return (
                                        <div className='blog_foot_comment_item' key={item.id}>
                                            <span className='blog_foot_comment_item_user'>{item.user_name}:</span>
                                            <span className='blog_foot_comment_item_content'>{item.content}</span>
                                            <div>{item.created_at}</div>
                                        </div>
                                    )
                                })
                            }
                        </div>
                    </div>
                )
            }
        </div>
    )
}

export default BlogFoot;