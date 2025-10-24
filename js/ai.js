(function ($) {
    "use strict";
    
    // 监听DOM加载完成
    window.addEventListener('DOMContentLoaded', function() {
        // Banner图片尺寸调整
        const adjustBannerSize = () => {
            const img = document.querySelector('.banner_img');
            const inner = document.querySelector('.banner_inner');
            if(img && inner) {
                img.style.height = window.innerHeight + 'px';
                inner.style.height = window.innerHeight + 'px'; 
                img.style.width = '100%';
            }
        };

        adjustBannerSize();
        window.addEventListener('resize', adjustBannerSize);

        // 常见问题
        const faqList = [
            '橡胶密封圈的材质有哪些？各有什么特点？',
            '橡胶密封圈的规格尺寸范围是多少？',
            '橡胶密封圈的耐温性和耐腐蚀性如何？',
            '橡胶密封圈的价格如何计算？受哪些因素影响？',
            '交货周期多久？是否支持紧急订单？'
        ];

        // AI问答知识库
        const qaList = [
            {
                keywords: ['材质', '类型', '橡胶', '密封圈是什么', '丁苯橡胶', '三元乙丙', '丁腈橡胶'],
                answer: `橡胶密封圈主要材质包括：\n\n丁苯橡胶（SBR）：通用型，耐油性一般，价格经济\n三元乙丙橡胶（EPDM）：耐候性极佳，耐臭氧，适合户外使用\n丁腈橡胶（NBR）：耐油性优异，适合油类介质\n氟橡胶（FKM）：耐高温、耐化学腐蚀，价格较高\n硅橡胶（VMQ）：耐温范围广，生物相容性好`
            },
            {
                keywords: ['规格', '尺寸', '范围', 'DN', '内径', '外径'],
                answer: `标准规格范围：\n\n内径：DN40~DN3000mm\n截面直径：3~20mm\n厚度：1.5~15mm\n\n特殊规格可定制，支持非标尺寸生产。`
            },
            {
                keywords: ['耐温', '耐腐蚀', '寿命', '使用寿命', '温度范围'],
                answer: `温度范围：\n\n丁苯橡胶：-40°C ~ +100°C\n三元乙丙：-50°C ~ +150°C\n丁腈橡胶：-30°C ~ +120°C\n氟橡胶：-20°C ~ +200°C\n硅橡胶：-60°C ~ +250°C\n\n使用寿命：正常工况下5-15年，取决于使用环境和维护情况。`
            },
            {
                keywords: ['质量', '标准', '检测', '保证', '认证'],
                answer: `我们通过以下方式保证质量：\n\n① 原材料检测（硬度、拉伸强度、伸长率）\n② 成品检测（尺寸精度、表面质量、密封性能）\n③ 第三方检测报告\n④ ISO9001质量管理体系认证\n⑤ 符合GB/T 3452.1国家标准`
            },
            {
                keywords: ['价格', '计算', '影响因素', '报价', '成本'],
                answer: `价格计算方式：\n\n按件数或重量报价，影响因素：\n\n材质类型（氟橡胶>硅橡胶>三元乙丙>丁腈橡胶>丁苯橡胶）\n规格尺寸（大规格成本更高）\n订单数量（量大从优）\n特殊要求（如食品级、防静电等）\n\n通常DN100以下规格价格在几元到几十元不等。`
            },
            {
                keywords: ['交货', '周期', '紧急订单', '发货', '生产周期'],
                answer: `标准产品：\n\n常规规格：3-7天发货\n特殊材质：7-15天\n定制规格：10-20天\n\n紧急订单可协商加急生产，但可能产生附加费用。`
            },
            {
                keywords: ['适用', '场景', '应用', '管道', '阀门', '泵', '法兰'],
                answer: `主要应用领域：\n\n管道连接：给排水、石油化工、天然气\n阀门密封：截止阀、球阀、蝶阀\n泵类设备：离心泵、齿轮泵、螺杆泵\n法兰连接：管道法兰、设备法兰\n机械设备：液压系统、气动系统\n\n根据介质特性选择合适的橡胶材质。`
            },
            {
                keywords: ['安装', '使用', '维护', '更换', '注意事项'],
                answer: `安装使用注意事项：\n\n① 检查密封圈表面无损伤、气泡\n② 安装前清洁密封面，涂抹润滑脂\n③ 避免过度拉伸或压缩\n④ 定期检查密封性能\n⑤ 发现老化、变形及时更换\n\n建议每2-3年检查一次密封圈状态。`
            },
            {
                keywords: ['区别', '橡胶密封圈和金属密封圈', '不同材质'],
                answer: `橡胶密封圈vs金属密封圈：\n\n橡胶密封圈：\n- 弹性好，密封性能优异\n- 安装简便，成本较低\n- 适用温度范围有限\n- 需要定期更换\n\n金属密封圈：\n- 耐高温高压\n- 使用寿命长\n- 安装要求高\n- 成本较高`
            },
            {
                keywords: ['运输', '包装', '储存', '防止'],
                answer: `包装储存要求：\n\n① 防潮包装，避免阳光直射\n② 温度控制在-10°C ~ +30°C\n③ 相对湿度不超过65%\n④ 避免与油类、酸碱物质接触\n⑤ 堆叠高度不超过1米\n⑥ 保质期通常为3年`
            },
            {
                keywords: ['售后', '问题', '退换', '补偿', '技术支持'],
                answer: `售后服务：\n\n① 提供技术咨询和选型指导\n② 质量问题7天内响应\n③ 支持现场技术指导\n④ 提供安装使用培训\n⑤ 长期技术支持服务`
            },
            {
                keywords: ['样品', '测试', '小样', '收费', '试用'],
                answer: `样品政策：\n\n① 标准规格可免费提供样品\n② 定制规格收取成本费\n③ 支持小批量试用\n④ 提供性能测试报告`
            },
            {
                keywords: ['出口', '国际标准', 'ASTM', 'EN', 'JIS', '商检'],
                answer: `出口支持：\n\n符合国际标准：\n- ASTM（美国标准）\n- EN（欧洲标准）\n- JIS（日本标准）\n- ISO（国际标准）\n\n可提供：\n- 商检证书\n- 原产地证明\n- 质量检测报告\n- 海运包装服务`
            }
        ];

        // AI聊天功能
        const input = document.querySelector('.input');
        const submit = document.querySelector('.submit');
        const messageList = document.querySelector('.message-list');
        const chatContainer = document.querySelector('.chat-container');

        if(!input || !submit || !messageList || !chatContainer) {
            console.error('找不到必要的DOM元素');
            return;
        }

        // 渲染常见问题到chat-container
        function renderFAQ() {
            const chatContainer = document.querySelector('.ai_box .chat-container .message-list');
            if (!chatContainer) return;
            // 查找欢迎语后插入
            const welcomeMsg = chatContainer.querySelector('.message.received .ai_msg');
            if (welcomeMsg) {
                // 创建FAQ容器
                let faqDiv = document.createElement('div');
                faqDiv.className = 'faq-list';
                faqDiv.style.margin = '10px 0 0 0';
                faqDiv.style.display = 'flex';
                faqDiv.style.flexWrap = 'wrap';
                faqDiv.style.gap = '8px';
                // 添加标题
                let faqTitle = document.createElement('div');
                faqTitle.textContent = '猜你想问';
                faqTitle.style.fontWeight = 'bold';
                faqTitle.style.margin = '0 8px 8px';
                faqTitle.style.width = '100%';
                faqDiv.appendChild(faqTitle);
                faqList.forEach(q => {
                    let btn = document.createElement('button');
                    btn.className = 'faq-btn';
                    btn.textContent = q;
                    btn.style.padding = '6px 12px';
                    btn.style.borderRadius = '16px';
                    btn.style.border = '1px solid #eee';
                    btn.style.background = '#f7f7f7';
                    btn.style.cursor = 'pointer';
                    btn.style.fontSize = '14px';
                    btn.addEventListener('click', function() {
                        // 填入输入框并自动提交
                        const input = document.querySelector('.ai_box .input');
                        if (input) {
                            input.value = q;
                            // 触发发送
                            document.querySelector('.ai_box .submit').click();
                        }
                    });
                    faqDiv.appendChild(btn);
                });
                // 插入到欢迎语后
                welcomeMsg.parentNode.insertAdjacentElement('afterend', faqDiv);
            }
        }

        // 页面加载后渲染FAQ
        renderFAQ();

        function appendMessage(text, type) {
            const msgDiv = document.createElement('div');
            msgDiv.className = 'message ' + type;
            msgDiv.style.marginBottom = '20px';
            
            const aiMsg = document.createElement('div');
            aiMsg.className = 'ai_msg';
            aiMsg.textContent = text;
            
            msgDiv.appendChild(aiMsg);
            messageList.appendChild(msgDiv);
            
            // 滚动到底部
            messageList.parentElement.scrollTop = messageList.parentElement.scrollHeight;
        }

        function typeWriter(text, type) {
            const msgDiv = document.createElement('div');
            msgDiv.className = 'message ' + type;
            msgDiv.style.marginBottom = '20px';
            
            const aiMsg = document.createElement('div');
            aiMsg.className = 'ai_msg';
            msgDiv.appendChild(aiMsg);
            messageList.appendChild(msgDiv);

            let i = 0;
            function typing() {
                if (i <= text.length) {
                    aiMsg.textContent = text.slice(0, i);
                    i++;
                    setTimeout(typing, 30);
                }
            }
            typing();
            messageList.parentElement.scrollTop = messageList.parentElement.scrollHeight;
        }

        // 智能问答匹配
        function getAnswer(question) {
            const q = question.toLowerCase();
            for (let i = 0; i < qaList.length; i++) {
                for (let k = 0; k < qaList[i].keywords.length; k++) {
                    if (q.includes(qaList[i].keywords[k].toLowerCase())) {
                        return qaList[i].answer;
                    }
                }
            }
            return null;
        }

        submit.addEventListener('click', function() {
            const val = input.value.trim();
            if (!val) return;
            appendMessage(val, 'sent');
            input.value = '';

            // 智能问答回复
            let answer = getAnswer(val);
            if (answer) {
                setTimeout(function() {
                    typeWriter(answer, 'received');
                }, 500);
            } else if (val === '您好' || val === '你好') {
                setTimeout(function() {
                    typeWriter('您好，请问有什么想要咨询的问题吗？', 'received');
                }, 500);
            } else {
                setTimeout(function() {
                    typeWriter('很抱歉，暂未找到相关答案，请详细描述您的问题。', 'received');
                }, 500);
            }
        });

        // 支持回车发送
        input.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                submit.click();
            }
        });
    });
})(jQuery);