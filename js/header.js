/**
 * Header组件 - 可复用的头部导航组件
 * 支持根据URL自动设置导航项选中状态
 */
class HeaderComponent {
    constructor() {
        this.navItems = [
            { text: '首页', href: 'index.html', id: 'home' },
            { 
                text: '关于我们', 
                href: 'about.html', 
                id: 'about',
                dropdown: true,
                dropdownId: 'dropdown02',
                children: [
                    { text: '企业简介', href: 'about-Introduction.html' },
                    { text: '企业资质', href: 'about-qualifications.html' },
                    { text: '企业专利', href: 'about-patents.html' },
                    { text: '企业荣誉', href: 'about-honors.html' },
                    { text: '社会责任', href: 'about-responsibility.html' }
                ]
            },
            { 
                text: '产品中心', 
                href: 'product.html', 
                id: 'products',
                dropdown: true,
                dropdownId: 'dropdown03',
                children: [
                    { text: 'T型球墨铸铁管密封圈', href: 'product-detail.html?type=t-type' },
                    { text: 'K型球墨铸铁管密封圈', href: 'product-detail.html?type=k-type' },
                    { text: 'SIA球墨铸铁管密封圈', href: 'product-detail.html?type=sia-type' },
                    { text: 'A型球墨铸铁管密封圈', href: 'product-detail.html?type=a-type' },
                    { text: 'T型防滑脱橡胶密封圈', href: 'product-detail.html?type=t-anti-slip' },
                    { text: 'XT2球墨铸铁管密封圈', href: 'product-detail.html?type=xt2-type' },
                    { text: '新兴锚型/T型防滑脱', href: 'product-detail.html?type=anchor-type' },
                    { text: '法兰橡胶密封垫', href: 'product-detail.html?type=flange-seal' },
                    { text: 'RRA橡胶密封圈', href: 'product-detail.html?type=rra-type' }
                ]
            },
            { 
                text: '技术研发', 
                href: 'technology.html', 
                id: 'research',
                dropdown: true,
                dropdownId: 'dropdown04',
                children: [
                    { text: '创新引擎', href: 'technology-innovation.html' },
                    { text: '智造能力', href: 'technology-manufacturing.html' },
                    { text: '检验检测', href: 'technology-inspection.html' }
                ]
            },
            { 
                text: '工程业绩', 
                href: 'project.html', 
                id: 'projects',
                dropdown: true,
                dropdownId: 'dropdown05',
                children: [
                    { text: '国内工程', href: 'project-factory.html' },
                    { text: '国外工程', href: 'project-oversea.html' },
                    { text: '销售网络', href: 'project-network.html' }
                ]
            },
            { 
                text: '新闻中心', 
                href: 'news.html', 
                id: 'news',
                dropdown: true,
                dropdownId: 'dropdown06',
                children: [
                    { text: '新闻中心', href: 'news.html' }
                ]
            },
            { text: '联系我们', href: 'contact.html', id: 'contact' }
        ];
    }

    /**
     * 生成header HTML
     * @returns {string} header HTML字符串
     */
    generateHeaderHTML() {
        return `
<header> 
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
            
            // 如果有下拉菜单
            if (item.dropdown && item.children) {
                const dropdownClass = isActive ? 'active dropdown' : 'dropdown';
                const dropdownItems = item.children.map(child => 
                    `<a class="dropdown-item" href="${child.href}">${child.text}</a>`
                ).join('\n              ');
                
                return `<li class="nav-item ${dropdownClass}"> 
              <a class="nav-link dropdown-toggle" href="#" id="${item.dropdownId}" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">${item.text}</a>
              <div class="dropdown-menu" aria-labelledby="${item.dropdownId}">
                ${dropdownItems}
              </div>
            </li>`;
            } else {
                // 普通导航项
                return `<li class="nav-item ${activeClass}"> <a class="nav-link" href="${item.href}">${item.text}</a> </li>`;
            }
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
