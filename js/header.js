/**
 * Header组件 - 可复用的头部导航组件
 * 支持根据URL自动设置导航项选中状态
 */
class HeaderComponent {
    constructor() {
        this.navItems = [
            { text: '首页', href: 'index.html', id: 'home' },
            { text: '关于我们', href: '#about-container', id: 'about' },
            { text: '产品中心', href: 'product.html', id: 'products' },
            { text: '技术研发', href: 'javascript:;', id: 'research' },
            { text: '工程业绩', href: 'javascript:;', id: 'projects' },
            { text: '新闻中心', href: 'javascript:;', id: 'news' }
        ];
    }

    /**
     * 生成header HTML
     * @returns {string} header HTML字符串
     */
    generateHeaderHTML() {
        return `
<header> 
  <!-- header upper -->
  <div class="header-upper">
    <div class="container">
      <div class="row">
        <div class="col-lg-6 col-md-8 col-sm-12 text-lg-start text-md-start text-sm-center">
          <ul class="list-inline">
            <li class="list-inline-item"> <span><i class="fas fa-map-marker-alt"></i>天津市武清区京滨工业园泰元道3号</span> </li>
            <li class="list-inline-item"> <span><a href="#"><i class="far fa-envelope"></i>jh3531@yeah.net</a></span> </li>
          </ul>
        </div>
        <div class="col-lg-6 col-md-4 col-sm-12 text-sm-center"> <a href="#" class="header-call-us float-lg-end float-md-end float-sm-none">全国统一服务电话 : <span>022-22198591</span></a> </div>
      </div>
    </div>
  </div>
  <!-- header upper end --> 
  <!-- navigation -->
  <div class="navigation">
    <div class="container">
      <nav class="navbar navbar-expand-md navbar-light p-0"> <a class="navbar-brand" href="index.html"><img src="img/logo.png" alt=""></a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse" aria-controls="navbarCollapse" aria-expanded="false" aria-label="Toggle navigation"> <span></span> <span></span> <span></span> </button>
        <div class="collapse navbar-collapse" id="navbarCollapse">
          <ul class="navbar-nav ms-auto">
            ${this.generateNavItems()}
          </ul>
        </div>
      </nav>
    </div>
  </div>
  <!-- navigation end --> 
</header>`;
    }

    /**
     * 生成导航项HTML
     * @returns {string} 导航项HTML字符串
     */
    generateNavItems() {
        const currentPage = this.getCurrentPage();
        
        return this.navItems.map(item => {
            const isActive = this.isCurrentPage(item, currentPage);
            const activeClass = isActive ? 'active' : '';
            
            return `<li class="nav-item ${activeClass}"> <a class="nav-link" href="${item.href}">${item.text}</a> </li>`;
        }).join('\n            ');
    }

    /**
     * 获取当前页面标识
     * @returns {string} 当前页面标识
     */
    getCurrentPage() {
        const pathname = window.location.pathname;
        const filename = pathname.split('/').pop();
        
        // 处理index.html或根路径
        if (filename === '' || filename === 'index.html' || filename === 'tjjh_web' || pathname.endsWith('/')) {
            return 'index.html';
        }
        
        return filename;
    }

    /**
     * 判断是否为当前页面
     * @param {Object} item 导航项对象
     * @param {string} currentPage 当前页面
     * @returns {boolean} 是否为当前页面
     */
    isCurrentPage(item, currentPage) {
        // 特殊处理首页
        if (item.id === 'home' && (currentPage === 'index.html' || currentPage === '')) {
            return true;
        }
        
        // 处理联系我们页面（使用about.html）
        if (item.id === 'contact' && currentPage === 'about.html') {
            return true;
        }
        
        // 其他页面直接比较文件名
        return item.href === currentPage;
    }

    /**
     * 渲染header到指定容器
     * @param {string} containerId 容器ID
     */
    render(containerId = 'header-container') {
        const container = document.getElementById(containerId);
        if (container) {
            container.innerHTML = this.generateHeaderHTML();
        } else {
            console.error(`找不到ID为 "${containerId}" 的容器元素`);
        }
    }

    /**
     * 初始化header组件
     * @param {string} containerId 容器ID，默认为'header-container'
     */
    init(containerId = 'header-container') {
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

// 自动初始化（如果页面中有header-container元素）
document.addEventListener('DOMContentLoaded', function() {
    const headerContainer = document.getElementById('header-container');
    if (headerContainer) {
        const header = new HeaderComponent();
        header.init();
    }
});

// 导出HeaderComponent类供手动使用
window.HeaderComponent = HeaderComponent;
