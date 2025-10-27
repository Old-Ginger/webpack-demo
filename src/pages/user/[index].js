import React, {
    use,
    useEffect,
    useLayoutEffect,
    useState
} from 'react';
import { useParams } from 'react-router-dom';
import request from '../../../utils/request';
import { respCode } from '../../../utils/constant';
import BlogFoot from '../../components/blogFoot';
import { formDate, handleJumpBack } from '../../../utils/common';
const UserSpace = () => {
    const { index } = useParams();
    const [userInfo, setUserInfo] = useState({});
    const [blogList, setBlogList] = useState([]);
    const [followInfo, setFollowInfo] = useState({});
    useLayoutEffect(() => {
        console.log('UserSpace mounted with index:', index);
        request({
            url: '/server/getFollowInfo',
            data: {
                user_id: index
            }
        }).then(resp => {
            console.log('Follow info response:', resp);
            if (resp.respCd === respCode.SUCCESS) {
                setFollowInfo(resp.data || {});
            }
        })

        request({
            url: '/server/getSpecificBlogList',
            data: {
                user_id: index,
                pageSize: 10
            }
        }).then(resp => {
            console.log('Blog list response:', resp);
            if (resp.respCd === respCode.SUCCESS) {
                setBlogList(resp.data || []);
            }
        }).catch(err => {
            console.log('Error fetching blog list:', err);
        });
    }, [index]);

    const handleGetUserInfo = () => {
        request({
            url: '/server/getUserInfo',
            data: {
                user_id: index
            }
        }).then(resp => {
            console.log('User info response:', resp);
            if (resp.respCd === respCode.SUCCESS) {
                setUserInfo(resp.data || {});
            }
        })
    }
    useEffect(() => {
        handleGetUserInfo()
        return () => {
            console.log('UserSpace unmounted');
        };
    }, []);
    return <div className='blog_area'>
        <div className="blog_left_col"></div>
        <div className="blog_mid_col">
            <div className='user_intro'>
                <span onClick={handleJumpBack}>返回</span>
                <div className='user_intro_name'>{userInfo.name}</div>
                <div>
                    <span>关注：{followInfo?.followeeCount || 0}</span>
                    <span style={{ marginLeft: '20px' }}>粉丝：{followInfo?.followerCount || 0}</span>
                </div>
                <div>
                    {
                        blogList.length > 0 && blogList.map((item) => {
                            return (
                                <div className="blog_item" key={item.id}>
                                    <div className="blog_item_left">
                                        <div
                                            key={item.id}
                                            className="blog_author_portrait"
                                        >
                                        </div>
                                    </div>
                                    <div className="blog_item_right">
                                        <div className="blog_item_head">
                                            <div className="blog_head_title"                                        >{item.title}</div>
                                            <div className="blog_head_ts">{formDate(item.created_at)}</div>
                                        </div>
                                        <div className="blog_item_content">
                                            {item.content}

                                            <div className="share_blog">
                                                {item.original_blog_title}:&nbsp;&nbsp;
                                                {item.original_blog_content}&nbsp;&nbsp;
                                            </div>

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
            </div>
        </div>
        <div className="blog_right_col"></div>

    </div>;
};

export default UserSpace;   