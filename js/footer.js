/**
 * Footer组件 - 可复用的页脚组件
 * 支持公司信息、联系方式和导航链接
 */
class FooterComponent {
    constructor() {
        this.companyInfo = {
            name: '天津市际华橡胶制品有限公司',
            nameEn: 'Tianjin Jihua Rubber Products Co., Ltd.',
            logo: 'img/logo.png',
            address: '天津市武清区京滨工业园泰元道3号',
            phone: '022-22198591',
            fax: '022-22198590',
            email: 'jh3531@yeah.net',
            qrCode: 'img/erweima.png'
        };
        
        this.navItems = [
            { text: '首页', href: 'index.html' },
            { text: '关于我们', href: 'about.html' },
            { text: '产品中心', href: 'product.html' },
            { text: '技术研发', href: 'javascript:;' },
            { text: '工程业绩', href: 'javascript:;' },
            { text: '新闻中心', href: 'javascript:;' }
        ];
        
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
<footer class="footer-dark">
  <div class="container">
    <div class="row align-items-center py-4">
      <!-- 左侧：Logo和公司名称 -->
      <div class="col-lg-3 col-md-4 col-sm-12 mb-3 mb-lg-0">
        <div class="footer-logo-section">
          <div class="d-flex align-items-center mb-2">
            <img src="${this.companyInfo.logo}" alt="${this.companyInfo.name}" class="footer-logo me-3">
          </div>
        </div>
      </div>
      
      <!-- 中间：联系信息 -->
      <div class="col-lg-4 col-md-4 col-sm-12 mb-3 mb-lg-0">
        <div class="footer-contact">
          <h6 class="footer-section-title mb-3">${this.companyInfo.name}</h6>
          <div class="footer-contact-info">
            <p class="footer-contact-item mb-1"><i class="fas fa-map-marker-alt me-2"></i>地址: ${this.companyInfo.address}</p>
            <p class="footer-contact-item mb-1"><i class="fas fa-phone me-2"></i>电话: ${this.companyInfo.phone}</p>
            <p class="footer-contact-item mb-1"><i class="fas fa-fax me-2"></i>传真: ${this.companyInfo.fax}</p>
            <p class="footer-contact-item mb-0"><i class="fas fa-envelope me-2"></i>邮箱: ${this.companyInfo.email}</p>
          </div>
        </div>
      </div>
      
      <!-- 右侧：导航链接 -->
      <div class="col-lg-3 col-md-4 col-sm-12 mb-3 mb-lg-0">
        <div class="footer-navigation">
          <div class="row">
            <div class="col-md-6 col-sm-12">
              <ul class="footer-nav-list">
                ${this.generateNavItems(0, 3)}
              </ul>
            </div>
            <div class="col-md-6 col-sm-12">
              <ul class="footer-nav-list">
                ${this.generateNavItems(3, 6)}
              </ul>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 最右侧：二维码 -->
      <div class="col-lg-2 col-md-12 col-sm-12 text-center text-lg-end">
        <div class="footer-qrcode">
          <img src="${this.companyInfo.qrCode}" alt="二维码" class="footer-qr-img">
        </div>
      </div>
    </div>
    
    <!-- 版权信息 -->
    <div class="row">
      <div class="col-12">
        <div class="footer-copyright text-center py-3 border-top">
          <p class="copyright-text mb-1">Copyright ©${this.copyright.year} ${this.copyright.company} 版权所有 All rights reserved.</p>
          <p class="copyright-text mb-0">地址: ${this.copyright.address} 维护单位: ${this.copyright.maintainer} [${this.copyright.icp}]</p>
        </div>
      </div>
    </div>
  </div>
</footer>`;
    }

    /**
     * 生成导航项HTML
     * @param {number} start 开始索引
     * @param {number} end 结束索引
     * @returns {string} 导航项HTML字符串
     */
    generateNavItems(start, end) {
        return this.navItems.slice(start, end).map(item => {
            return `<li><a href="${item.href}">${item.text}</a></li>`;
        }).join('\n                ');
    }

    /**
     * 更新公司信息
     * @param {Object} companyInfo 公司信息对象
     */
    updateCompanyInfo(companyInfo) {
        this.companyInfo = { ...this.companyInfo, ...companyInfo };
    }

    /**
     * 更新导航项
     * @param {Array} navItems 导航项数组
     */
    updateNavItems(navItems) {
        this.navItems = navItems;
    }

    /**
     * 更新版权信息
     * @param {Object} copyright 版权信息对象
     */
    updateCopyright(copyright) {
        this.copyright = { ...this.copyright, ...copyright };
    }

    /**
     * 渲染footer到指定容器
     * @param {string} containerId 容器ID
     */
    render(containerId = 'footer-container') {
        const container = document.getElementById(containerId);
        if (container) {
            container.innerHTML = this.generateFooterHTML();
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
