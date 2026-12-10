/**
 * 社区板块
 */
import request from '@/utils/request'

/**
 * 获取所有板块
 * @param {*} data
 */
export function getCommunityPlateList(data) {
  return request({
    url: '^/AppMgr/communityPlate/list',
    method: 'get',
    data
  })
}
