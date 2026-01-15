// mm-api.js
(function() {
const _apiList = [{
	code: "003",
	title: '高质量纯妹',
	label: '',
	apiData: {
		apiTitle: '高质量纯妹',
		api: 'http://api.yujn.cn/api/zzxjj.php?type=video',
		data: '',
		type: 'link'
	},
}, {
	code: "001",
	title: '黑丝',
	label: '',
	apiData: {
		apiTitle: '黑丝',
		api: 'https://api.yujn.cn/api/heisis.php?type=video',
		data: '',
		type: 'link'
	}
}, {
	code: "002",
	title: '抖音萌妹',
	label: '',
	apiData: {
		apiTitle: '抖音萌妹',
		api: 'https://api.yujn.cn/api/nvda.php?type=video',
		data: '',
		type: 'link'
	}
},  {
	code: "005",
	title: '清纯萝莉',
	label: '',
	apiData: {
		apiTitle: '清纯萝莉',
		api: 'http://api.yujn.cn/api/zzxjj.php?temps=',
		data: '',
		type: 'random'
	},
}, {
	code: "007",
	title: '快手扭一扭',
	label: '',
	apiData: {
		apiTitle: '快手扭一扭',
		api: 'http://v.nrzj.vip/video.php?_t=',
		data: '',
		type: 'random'
	},
}, {
	code: "009",
	title: '妹纸',
	label: '',
	apiData: {
		apiTitle: '妹纸',
		api: 'http://v.nrzj.vip/video.php',
		data: '',
		type: 'link'
	},
}, {
	code: "010",
	title: '清纯',
	label: '',
	apiData: {
		apiTitle: '清纯',
		api: 'http://api.yujn.cn/api/zzxjj.php?type=video',
		data: '',
		type: 'link'
	},
}, {
	code: "011",
	title: '甜妹',
	label: '',
	apiData: {
		apiTitle: '甜妹',
		api: 'http://api.yujn.cn/api/xjj.php?type=video',
		data: '',
		type: 'link'
	},
}, {
	code: "018",
	title: '快手女大学生',
	label: '',
	apiData: {
		apiTitle: '快手女大学生',
		api: 'https://api.yujn.cn/api/nvda.php?type=video',
		data: '',
		type: 'link'
	},
}, {
	code: "019",
	title: '黑丝系列',
	label: '',
	apiData: {
		apiTitle: '黑丝系列',
		api: 'http://api.yujn.cn/api/heisis.php?type=video',
		data: '',
		type: 'link'
	},
}, {
	code: "020",
	title: '慢摇系列',
	label: '',
	apiData: {
		apiTitle: '慢摇系列',
		api: 'http://api.yujn.cn/api/manyao.php?type=video',
		data: '',
		type: 'link'
	},
}, {
	code: "021",
	title: '吊带系列',
	label: '',
	apiData: {
		apiTitle: '吊带系列',
		api: 'http://api.yujn.cn/api/diaodai.php?type=video',
		data: '',
		type: 'link'
	},
}, {
	code: "022",
	title: '清纯系列',
	label: '',
	apiData: {
		apiTitle: '清纯系列',
		api: 'http://api.yujn.cn/api/qingchun.php?type=video',
		data: '',
		type: 'link'
	},
}, {
	code: "023",
	title: '女高系列',
	label: '',
	apiData: {
		apiTitle: '女高系列',
		api: 'http://api.yujn.cn/api/nvgao.php?type=video',
		data: '',
		type: 'link'
	},
}, {
	code: "024",
	title: '快手变装系列',
	label: '',
	apiData: {
		apiTitle: '快手变装系列',
		api: 'http://api.yujn.cn/api/ksbianzhuang.php?type=video',
		data: '',
		type: 'link'
	},
}, {
	code: "025",
	title: '甜妹系列',
	label: '',
	apiData: {
		apiTitle: '甜妹系列',
		api: 'http://api.yujn.cn/api/tianmei.php?type=video',
		data: '',
		type: 'link'
	},
}, {
	code: "026",
	title: '欲梦视频',
	label: '',
	apiData: {
		apiTitle: '欲梦视频',
		api: 'http://api.yujn.cn/api/ndym.php?type=video',
		data: '',
		type: 'link'
	},
}, {
	code: "027",
	title: '热舞视频',
	label: '',
	apiData: {
		apiTitle: '热舞视频',
		api: 'http://api.yujn.cn/api/rewu.php?type=video',
		data: '',
		type: 'link'
	},
}, {
	code: "028",
	title: '小姐姐视频',
	label: '',
	apiData: {
		apiTitle: '小姐姐视频',
		api: 'http://api.yujn.cn/api/ksxjjsp.php',
		data: '',
		type: 'link'
	},
},   {
	code: "031",
	title: '小姐姐',
	label: '',
	apiData: {
		apiTitle: '黑丝',
		api: 'https://api.cenguigui.cn/api/mp4/MP4_xiaojiejie.php',
		data: '',
		type: 'link'
	}
},   {
	code: "032",
	title: '高质量',
	label: '',
	apiData: {
		apiTitle: '高质量',
		api: 'https://api.lolimi.cn/API/xjj/xjj.php',
		data: '',
		type: 'link'
	}
},   {
	code: "033",
	title: '随机小姐姐',
	label: '',
	apiData: {
		apiTitle: '高质量',
		api: 'https://v2.xxapi.cn/api/meinv',
		data: 'data',
		type: 'data'
	}
},{
	code: "034",
	title: '小姐姐',
	label: '',
	apiData: {
		apiTitle: '高质量',
		api: 'https://api.dwo.cc/api/ksvideo',
		data: '',
		type: 'link'
	}
}];

// 公共访问方法
function getApiList() {
	// 返回副本防止外部修改原始数据
	return JSON.parse(JSON.stringify(_apiList));
}

// 按code查找API
function getApiByCode(code) {
	return _apiList.find(api => api.code === code) || null;
}
function setMMStorage(state) {
	window.localStorage.setItem("MM_STATE",JSON.stringify(state))
}
function getMMStorage() {
	const str = window.localStorage.getItem("MM_STATE");
	if(!str){
		return {
			code:"MM_STATE",
			apiCode:"",
			currentApiIndex: 0,
			currentVideo: '',
			autoPlay: false,
			errorCount: 0,
			maxErrors: 3
		}
	}
	const map = JSON.parse(str)
	if(!map || map.code!=="MM_STATE"){
		return {
			code:"MM_STATE",
			apiCode:"",
			currentApiIndex: 0,
			currentVideo: '',
			autoPlay: false,
			errorCount: 0,
			maxErrors: 3
		}
	}
	return map;
}
// 暴露到全局命名空间
window.MMApi = {
	getApiList,
	getApiByCode,
	setMMStorage,
	getMMStorage,
	version: "1.0.0"
};
})();
