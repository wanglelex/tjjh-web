/**
 * Footer组件 - 可复用的页脚组件
 * 支持公司信息、联系方式和联系表单
 */
class FooterComponent {
    constructor() {
        this.companyInfo = {
            name: '天津市际华橡胶制品有限公司',
            nameEn: 'Tianjin Jihua Rubber Products Co., Ltd.',
            logo: 'img/logowhite.png',
            address: '天津市武清区京滨工业园泰元道3号',
            phone: '022-22198591',
            fax: '022-22198590',
            email: 'jh3531@yeah.net',
            qrCode: 'img/erweima.png',
            icons: {
                phone: 'img/icon/3.png',
                fax: 'img/icon/4.png',
                address: 'img/icon/2.png',
                email: 'img/icon/1.png'
            }
        };
        
        this.copyright = {
            year: '2020',
            company: '天津市际华橡胶制品有限公司',
            address: '天津市武清区京滨工业园泰元道3号',
            maintainer: '华视鼎信文化传媒（北京）有限公司',
            icp: '津ICP备17000537号-1'
        };
    }

    /**
     * 生成footer HTML
     * @returns {string} footer HTML字符串
     */
    generateFooterHTML() {
        return `
<footer class="footer">
  <div class="footer-dark">
    <div class="container">
      <div class="row">
        <!-- 左侧：公司信息 -->
        <div class="col-md-8 footer-left-section col-12">
          <div class="footer-company-info">
            <!-- Logo和公司名称 -->
            <div class="footer-logo-section">
              <div class="d-flex align-items-center mb-3">
                <img src="${this.companyInfo.logo}" alt="${this.companyInfo.name}" class="footer-logo me-3">
              </div>
            </div>
            
            <!-- 分隔线 -->
            <div class="footer-divider"></div>
            
            <!-- 联系信息 -->
            <div class="footer-contact-info">
              <div class="row">
                <div class="col-md-5">
                  <div class="footer-contact-item">
                    <img src="${this.companyInfo.icons.phone}" alt="">
                    <span class="footer-contact-text">电话:${this.companyInfo.phone}</span>
                  </div>
                  <div class="footer-contact-item">
                    <img src="${this.companyInfo.icons.fax}" alt="">
                    <span class="footer-contact-text">传真:${this.companyInfo.fax}</span>
                  </div>
                </div>
                <div class="col-md-5">
                  <div class="footer-contact-item">
                    <img src="${this.companyInfo.icons.address}" alt="">
                    <span class="footer-contact-text">地址:${this.companyInfo.address}</span>
                  </div>
                  <div class="footer-contact-item">
                    <img src="${this.companyInfo.icons.email}" alt="">
                    <span class="footer-contact-text">邮箱:${this.companyInfo.email}</span>
                  </div>
                </div>
                <div class="col-md-2">
                  <div class="footer-qrcode">
                    <img src="${this.companyInfo.qrCode}" alt="二维码" class="footer-qr-img">
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- 右侧：联系表单 -->
        <div class="col-md-4 footer-right-section col-12">
          <div class="footer-contact-form">
            <form class="contact-form" id="footerContactForm">
              <div class="form-group">
                <textarea 
                  class="form-control footer-textarea" 
                  id="message" 
                  name="message" 
                  placeholder="*留言内容" 
                  rows="4" 
                  required
                ></textarea>
              </div>
              <div class="form-group">
                <input 
                  type="tel" 
                  class="form-control footer-input" 
                  id="phone" 
                  name="phone" 
                  placeholder="*手机" 
                  required
                >
              </div>
              <div class="form-group">
                <button type="submit" class="btn footer-submit-btn">提交</button>
              </div>
            </form>
          </div>
        </div>
      </div>
      
      <!-- 版权信息 -->
      <div class="row">
        <div class="col-12">
          <div class="footer-copyright text-center py-3">
            <p class="copyright-text mb-1">Copyright ©${this.copyright.year} ${this.copyright.company} 版权所有 All rights reserved.</p>
            <p class="copyright-text mb-0">地址: ${this.copyright.address} 维护单位: ${this.copyright.maintainer} [${this.copyright.icp}]</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</footer>`;
    }

    /**
     * 更新公司信息
     * @param {Object} companyInfo 公司信息对象
     */
    updateCompanyInfo(companyInfo) {
        this.companyInfo = { ...this.companyInfo, ...companyInfo };
    }

    /**
     * 更新版权信息
     * @param {Object} copyright 版权信息对象
     */
    updateCopyright(copyright) {
        this.copyright = { ...this.copyright, ...copyright };
    }

    /**
     * 初始化联系表单功能
     */
    initContactForm() {
        const form = document.getElementById('footerContactForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleFormSubmit(form);
            });
        }
    }

    /**
     * 处理表单提交
     * @param {HTMLFormElement} form 表单元素
     */
    handleFormSubmit(form) {
        const formData = new FormData(form);
        const message = formData.get('message');
        const phone = formData.get('phone');

        // 简单验证
        if (!message.trim()) {
            alert('请输入留言内容');
            return;
        }

        if (!phone.trim()) {
            alert('请输入手机号码');
            return;
        }

        // 手机号格式验证
        const phoneRegex = /^1[3-9]\d{9}$/;
        if (!phoneRegex.test(phone)) {
            alert('请输入正确的手机号码');
            return;
        }

        // 模拟提交（实际项目中应该发送到服务器）
        this.submitContactForm(message, phone);
    }

    /**
     * 提交联系表单
     * @param {string} message 留言内容
     * @param {string} phone 手机号码
     */
    submitContactForm(message, phone) {
        // 显示加载状态
        const submitBtn = document.querySelector('.footer-submit-btn');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = '提交中...';
        submitBtn.disabled = true;

        // 模拟网络请求
        setTimeout(() => {
            // 这里应该发送到实际的服务器端点
            console.log('联系表单提交:', { message, phone });
            
            // 显示成功消息
            alert('留言提交成功！我们会尽快与您联系。');
            
            // 重置表单
            document.getElementById('footerContactForm').reset();
            
            // 恢复按钮状态
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 1000);
    }

    /**
     * 渲染footer到指定容器
     * @param {string} containerId 容器ID
     */
    render(containerId = 'footer-container') {
        const container = document.getElementById(containerId);
        if (container) {
            container.innerHTML = this.generateFooterHTML();
            this.initContactForm(); // 初始化表单功能
        } else {
            console.error(`找不到ID为 "${containerId}" 的容器元素`);
        }
    }

    /**
     * 初始化footer组件
     * @param {string} containerId 容器ID，默认为'footer-container'
     */
    init(containerId = 'footer-container') {
        // 等待DOM加载完成
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.render(containerId);
            });
        } else {
            this.render(containerId);
        }
    }
}

// 自动初始化（如果页面中有footer-container元素）
document.addEventListener('DOMContentLoaded', function() {
    const footerContainer = document.getElementById('footer-container');
    if (footerContainer) {
        const footer = new FooterComponent();
        footer.init();
    }
});

// 导出FooterComponent类供手动使用
window.FooterComponent = FooterComponent;
