/**
 * ImageGalleryComponent 使用示例
 * 展示如何在其他页面中使用图片画廊组件
 */

// 示例1: 基本使用（自动初始化）
// 只需要在HTML中添加.venobox类，组件会自动初始化
// <a href="image.jpg" class="venobox" data-gall="my-gallery">
//   <img src="image.jpg" alt="图片">
// </a>

// 示例2: 手动初始化
document.addEventListener('DOMContentLoaded', function() {
    // 创建自定义配置的图片画廊
    const customGallery = new ImageGalleryComponent({
        minWidth: '40rem',
        numeratio: true,
        infinigall: true,
        share: false,
        spinner: 'rotating-plane',
        onOpen: function() {
            console.log('图片弹窗已打开');
        },
        onClose: function() {
            console.log('图片弹窗已关闭');
        },
        onChange: function() {
            console.log('切换到下一张图片');
        }
    });
    
    // 初始化
    customGallery.init('.my-custom-gallery');
});

// 示例3: 动态创建图片画廊
function createDynamicGallery() {
    const images = [
        'img/gallery/1.jpg',
        'img/gallery/2.jpg',
        'img/gallery/3.jpg',
        { url: 'img/gallery/4.jpg', alt: '自定义描述', title: '图片标题' }
    ];
    
    const gallery = new ImageGalleryComponent();
    gallery.addImagesToGallery(
        images, 
        '#gallery-container', 
        'dynamic-gallery',
        {
            containerClass: 'my-gallery-grid',
            itemClass: 'my-gallery-item',
            altPrefix: '画廊图片'
        }
    );
}

// 示例4: 更新配置
function updateGallerySettings() {
    if (window.ImageGallery) {
        window.ImageGallery.updateOptions({
            minWidth: '50rem',
            numeratio: false
        });
    }
}

// 示例5: 获取当前配置
function getCurrentSettings() {
    if (window.ImageGallery) {
        const options = window.ImageGallery.getOptions();
        console.log('当前配置:', options);
        return options;
    }
}

// 示例6: 销毁组件
function destroyGallery() {
    if (window.ImageGallery) {
        window.ImageGallery.destroy();
        console.log('图片画廊组件已销毁');
    }
}

// 示例7: 在HTML中使用
/*
<!-- 基本用法 -->
<div class="image-gallery">
    <a href="img/1.jpg" class="venobox" data-gall="gallery1">
        <img src="img/1.jpg" alt="图片1">
    </a>
    <a href="img/2.jpg" class="venobox" data-gall="gallery1">
        <img src="img/2.jpg" alt="图片2">
    </a>
</div>

<!-- 带标题的图片 -->
<a href="img/3.jpg" class="venobox" data-gall="gallery2" title="这是图片标题">
    <img src="img/3.jpg" alt="图片3">
</a>

<!-- 单张图片（不在画廊中） -->
<a href="img/single.jpg" class="venobox">
    <img src="img/single.jpg" alt="单张图片">
</a>
*/

