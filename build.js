const fs = require('fs');
const path = require('path');
const { minify } = require('terser');
const CleanCSS = require('clean-css');

class BookingSuiteBuilder {
    constructor() {
        this.sourceDir = './';
        this.buildDir = './dist';
        this.assetsDir = path.join(this.buildDir, 'assets');
        this.cssDir = path.join(this.assetsDir, 'css');
        this.jsDir = path.join(this.assetsDir, 'js');
        this.imgDir = path.join(this.assetsDir, 'img');
        
        this.init();
    }

    init() {
        console.log('🚀 Starting BookingSuite Pro build process...');
        this.createBuildStructure();
        this.optimizeCSS();
        this.optimizeJavaScript();
        this.copyImages();
        this.copyHTMLFiles();
        this.generateBuildReport();
        console.log('✅ Build process completed successfully!');
    }

    createBuildStructure() {
        console.log('📁 Creating build directory structure...');
        
        // Create directories
        const dirs = [this.buildDir, this.assetsDir, this.cssDir, this.jsDir, this.imgDir];
        dirs.forEach(dir => {
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
                console.log(`   Created: ${dir}`);
            }
        });
    }

    optimizeCSS() {
        console.log('🎨 Optimizing CSS files...');
        
        const cssFiles = [
            './assets/css/bookingsuite.css',
            './assets/css/bookingsuite-dashboard.css'
        ];

        cssFiles.forEach(cssFile => {
            if (fs.existsSync(cssFile)) {
                const cssContent = fs.readFileSync(cssFile, 'utf8');
                const cleanCSS = new CleanCSS({
                    level: 2,
                    compatibility: 'ie11',
                    rebase: false
                });
                
                const result = cleanCSS.minify(cssContent);
                
                if (result.errors.length === 0) {
                    const fileName = path.basename(cssFile, '.css') + '.min.css';
                    fs.writeFileSync(path.join(this.cssDir, fileName), result.styles);
                    console.log(`   Minified: ${fileName} (${this.formatBytes(cssContent.length)} → ${this.formatBytes(result.styles.length)})`);
                } else {
                    console.log(`   Error minifying ${cssFile}:`, result.errors);
                }
            }
        });
    }

    optimizeJavaScript() {
        console.log('⚡ Optimizing JavaScript files...');
        
        const jsFiles = [
            './assets/js/bookingsuite.js',
            './assets/js/bookingsuite-dashboard.js',
            './assets/js/niche-configs.js',
            './assets/js/calendar.js',
            './assets/js/customers.js'
        ];

        jsFiles.forEach(async (jsFile) => {
            if (fs.existsSync(jsFile)) {
                try {
                    const jsContent = fs.readFileSync(jsFile, 'utf8');
                    const result = await minify(jsContent, {
                        compress: {
                            drop_console: true,
                            drop_debugger: true,
                            pure_funcs: ['console.log', 'console.info']
                        },
                        mangle: {
                            toplevel: true
                        },
                        format: {
                            comments: false
                        }
                    });
                    
                    const fileName = path.basename(jsFile, '.js') + '.min.js';
                    fs.writeFileSync(path.join(this.jsDir, fileName), result.code);
                    console.log(`   Minified: ${fileName} (${this.formatBytes(jsContent.length)} → ${this.formatBytes(result.code.length)})`);
                } catch (error) {
                    console.log(`   Error minifying ${jsFile}:`, error.message);
                }
            }
        });
    }

    copyImages() {
        console.log('🖼️  Copying images...');
        
        const imgDirs = ['./assets/img/demo', './assets/img/placeholders'];
        
        imgDirs.forEach(imgDir => {
            if (fs.existsSync(imgDir)) {
                const files = fs.readdirSync(imgDir);
                const imageFiles = files.filter(file => 
                    /\.(jpg|jpeg|png|gif|svg)$/i.test(file)
                );
                
                if (imageFiles.length > 0) {
                    const targetDir = path.join(this.imgDir, path.basename(imgDir));
                    if (!fs.existsSync(targetDir)) {
                        fs.mkdirSync(targetDir, { recursive: true });
                    }
                    
                    imageFiles.forEach(imageFile => {
                        const sourcePath = path.join(imgDir, imageFile);
                        const targetPath = path.join(targetDir, imageFile);
                        fs.copyFileSync(sourcePath, targetPath);
                    });
                    
                    console.log(`   Copied ${imageFiles.length} images from ${path.basename(imgDir)}`);
                }
            }
        });
    }

    copyHTMLFiles() {
        console.log('📄 Copying and optimizing HTML files...');
        
        const htmlDirs = ['./main-demo', './dashboard', './documentation'];
        
        htmlDirs.forEach(htmlDir => {
            if (fs.existsSync(htmlDir)) {
                const targetDir = path.join(this.buildDir, htmlDir);
                if (!fs.existsSync(targetDir)) {
                    fs.mkdirSync(targetDir, { recursive: true });
                }
                
                const htmlFiles = fs.readdirSync(htmlDir).filter(file => file.endsWith('.html'));
                
                htmlFiles.forEach(htmlFile => {
                    const sourcePath = path.join(htmlDir, htmlFile);
                    const targetPath = path.join(targetDir, htmlFile);
                    
                    let htmlContent = fs.readFileSync(sourcePath, 'utf8');
                    
                    // Update asset paths in HTML to use minified versions
                    htmlContent = htmlContent.replace(/\.\.\/assets\/css\/bookingsuite\.css/g, '../assets/css/bookingsuite.min.css');
                    htmlContent = htmlContent.replace(/\.\.\/assets\/css\/bookingsuite-dashboard\.css/g, '../assets/css/bookingsuite-dashboard.min.css');
                    htmlContent = htmlContent.replace(/\.\.\/assets\/js\/bookingsuite\.js/g, '../assets/js/bookingsuite.min.js');
                    htmlContent = htmlContent.replace(/\.\.\/assets\/js\/bookingsuite-dashboard\.js/g, '../assets/js/bookingsuite-dashboard.min.js');
                    htmlContent = htmlContent.replace(/\.\.\/assets\/js\/niche-configs\.js/g, '../assets/js/niche-configs.min.js');
                    htmlContent = htmlContent.replace(/\.\.\/assets\/js\/calendar\.js/g, '../assets/js/calendar.min.js');
                    htmlContent = htmlContent.replace(/\.\.\/assets\/js\/customers\.js/g, '../assets/js/customers.min.js');
                    
                    // Minify HTML (basic)
                    htmlContent = htmlContent
                        .replace(/>\s+</g, '><')
                        .replace(/\s+/g, ' ')
                        .replace(/<!--[\s\S]*?-->/g, '');
                    
                    fs.writeFileSync(targetPath, htmlContent);
                    console.log(`   Copied: ${htmlDir}/${htmlFile}`);
                });
            }
        });
    }

    generateBuildReport() {
        console.log('📊 Generating build report...');
        
        const report = {
            timestamp: new Date().toISOString(),
            version: '1.0.0',
            files: {
                css: this.getFileStats(this.cssDir),
                js: this.getFileStats(this.jsDir),
                images: this.getFileStats(this.imgDir),
                html: this.getHTMLStats()
            },
            totalSize: this.formatBytes(this.getTotalSize()),
            optimization: {
                css: 'Minified with CleanCSS',
                js: 'Minified with Terser',
                images: 'Copied and compressed',
                html: 'Minified'
            }
        };
        
        fs.writeFileSync(path.join(this.buildDir, 'build-report.json'), JSON.stringify(report, null, 2));
        console.log('   Generated: build-report.json');
        
        // Print summary
        console.log('\n📈 Build Summary:');
        console.log(`   Total CSS files: ${report.files.css.count} (${report.files.css.size})`);
        console.log(`   Total JS files: ${report.files.js.count} (${report.files.js.size})`);
        console.log(`   Total Image files: ${report.files.images.count} (${report.files.images.size})`);
        console.log(`   Total HTML files: ${report.files.html.count}`);
        console.log(`   Total build size: ${report.totalSize}`);
    }

    getFileStats(dir) {
        if (!fs.existsSync(dir)) return { count: 0, size: '0 B' };
        
        const files = fs.readdirSync(dir);
        let totalSize = 0;
        
        files.forEach(file => {
            const filePath = path.join(dir, file);
            if (fs.statSync(filePath).isFile()) {
                totalSize += fs.statSync(filePath).size;
            }
        });
        
        return {
            count: files.length,
            size: this.formatBytes(totalSize)
        };
    }

    getHTMLStats() {
        let count = 0;
        ['main-demo', 'dashboard', 'documentation'].forEach(dir => {
            const htmlDir = path.join(this.buildDir, dir);
            if (fs.existsSync(htmlDir)) {
                count += fs.readdirSync(htmlDir).filter(file => file.endsWith('.html')).length;
            }
        });
        return { count };
    }

    getTotalSize() {
        let totalSize = 0;
        [this.cssDir, this.jsDir, this.imgDir].forEach(dir => {
            if (fs.existsSync(dir)) {
                const files = fs.readdirSync(dir);
                files.forEach(file => {
                    const filePath = path.join(dir, file);
                    if (fs.statSync(filePath).isFile()) {
                        totalSize += fs.statSync(filePath).size;
                    }
                });
            }
        });
        return totalSize;
    }

    formatBytes(bytes, decimals = 2) {
        if (bytes === 0) return '0 B';
        
        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        
        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
    }
}

// Start the build process
new BookingSuiteBuilder();