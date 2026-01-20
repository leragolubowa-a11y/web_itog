// Основной скрипт приложения
document.addEventListener('DOMContentLoaded', () => {
    // Инициализация приложения
    initApp();
});

// Глобальные переменные
let cart = [];
let currentCategory = 'all';

// Инициализация приложения
function initApp() {
    renderMenu();
    setupEventListeners();
    updateCartDisplay();
}

// Рендеринг меню
function renderMenu() {
    const menuContainer = document.getElementById('menu-items');
    const filteredItems = currentCategory === 'all' 
        ? menuItems 
        : menuItems.filter(item => item.category === currentCategory);
    
    if (filteredItems.length === 0) {
        menuContainer.innerHTML = '<p class="no-items">Нет блюд в этой категории</p>';
        return;
    }
    
    const menuHTML = filteredItems.map(item => `
        <div class="menu-item" data-id="${item.id}">
            <div class="item-image" style="background-image: url('${item.image}')"></div>
            <div class="item-content">
                <div class="item-header">
                    <h3>${item.name}</h3>
                    <div class="item-price">${item.price} ₽</div>
                </div>
                <p class="item-description">${item.description}</p>
                <div class="item-footer">
                    <div class="item-time">
                        <i class="fas fa-clock"></i> ${item.time} мин
                    </div>
                    <button class="add-to-cart" data-id="${item.id}">
                        <i class="fas fa-cart-plus"></i> В корзину
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    menuContainer.innerHTML = menuHTML;
}

// Настройка обработчиков событий
function setupEventListeners() {
    // Фильтрация по категориям
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelector('.category-btn.active').classList.remove('active');
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            renderMenu();
        });
    });
    
    // Добавление в корзину
    document.addEventListener('click', (e) => {
        if (e.target.closest('.add-to-cart')) {
            const itemId = parseInt(e.target.closest('.add-to-cart').dataset.id);
            addToCart(itemId);
        }
        
        // Увеличение количества
        if (e.target.closest('.quantity-btn.increase')) {
            const itemId = parseInt(e.target.closest('.cart-item').dataset.id);
            changeQuantity(itemId, 1);
        }
        
        // Уменьшение количества
        if (e.target.closest('.quantity-btn.decrease')) {
            const itemId = parseInt(e.target.closest('.cart-item').dataset.id);
            changeQuantity(itemId, -1);
        }
        
        // Удаление из корзины
        if (e.target.closest('.remove-item')) {
            const itemId = parseInt(e.target.closest('.cart-item').dataset.id);
            removeFromCart(itemId);
        }
    });
    
    // Очистка корзины
    document.getElementById('clear-cart').addEventListener('click', clearCart);
    
    // Оформление заказа
    document.getElementById('checkout-btn').addEventListener('click', checkout);
    
    // Закрытие модального окна
    document.querySelector('.close-modal').addEventListener('click', closeModal);
    document.getElementById('close-modal-btn').addEventListener('click', closeModal);
    
    // Закрытие модального окна при клике вне его
    document.getElementById('order-modal').addEventListener('click', (e) => {
        if (e.target === document.getElementById('order-modal')) {
            closeModal();
        }
    });
    
    // Плавная прокрутка для навигации
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Обновление активной ссылки в навигации
                document.querySelectorAll('.nav a').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });
}

// Работа с корзиной
function addToCart(itemId) {
    const menuItem = menuItems.find(item => item.id === itemId);
    if (!menuItem) return;
    
    const existingItem = cart.find(item => item.id === itemId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...menuItem,
            quantity: 1
        });
    }
    
    updateCartDisplay();
    showNotification(`${menuItem.name} добавлен(а) в корзину!`);
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCartDisplay();
}

function changeQuantity(itemId, change) {
    const cartItem = cart.find(item => item.id === itemId);
    if (!cartItem) return;
    
    cartItem.quantity += change;
    
    if (cartItem.quantity <= 0) {
        removeFromCart(itemId);
    } else {
        updateCartDisplay();
    }
}

function clearCart() {
    if (cart.length === 0) return;
    
    if (confirm('Вы уверены, что хотите очистить корзину?')) {
        cart = [];
        updateCartDisplay();
        showNotification('Корзина очищена');
    }
}

// Обновление отображения корзины
function updateCartDisplay() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const totalItemsElement = document.getElementById('total-items');
    const totalPriceElement = document.getElementById('total-price');
    const totalTimeElement = document.getElementById('total-time');
    const finalPriceElement = document.getElementById('final-price');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    // Обновление счетчика в шапке
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Обновление содержимого корзины
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart-message">
                <i class="fas fa-shopping-basket"></i>
                <p>Ваша корзина пуста</p>
                <p>Добавьте блюда из меню</p>
            </div>
        `;
    } else {
        const cartHTML = cart.map(item => `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <div class="cart-item-details">
                        <span>${item.price} ₽</span>
                        <span><i class="fas fa-clock"></i> ${item.time} мин</span>
                    </div>
                </div>
                <div class="cart-item-controls">
                    <div class="quantity-controls">
                        <button class="quantity-btn decrease">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn increase">+</button>
                    </div>
                    <button class="remove-item" title="Удалить">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
            </div>
        `).join('');
        
        cartItemsContainer.innerHTML = cartHTML;
    }
    
    // Расчет итогов
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const totalTime = Math.max(20, cart.reduce((sum, item) => sum + (item.time * item.quantity), 0));
    
    // Обновление итоговой информации
    totalItemsElement.textContent = totalItems;
    totalPriceElement.textContent = `${totalPrice} ₽`;
    totalTimeElement.textContent = `${totalTime} мин`;
    finalPriceElement.textContent = `${totalPrice} ₽`;
    
    // Активация/деактивация кнопки оформления заказа
    checkoutBtn.disabled = cart.length === 0;
}

// Оформление заказа
function checkout() {
    if (cart.length === 0) return;
    
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const totalTime = Math.max(20, cart.reduce((sum, item) => sum + (item.time * item.quantity), 0));
    const deliveryTime = totalTime + 30; // Предполагаемое время доставки
    
    // Обновление информации в модальном окне
    document.getElementById('order-time').textContent = `${totalTime} мин`;
    document.getElementById('delivery-time').textContent = `${deliveryTime} мин`;
    document.getElementById('order-total').textContent = `${totalPrice} ₽`;
    document.getElementById('order-number').textContent = Math.floor(Math.random() * 20000) + 15000;
    
    // Показ модального окна
    document.getElementById('order-modal').style.display = 'flex';
    
    // Очистка корзины после оформления заказа
    cart = [];
    updateCartDisplay();
}

// Закрытие модального окна
function closeModal() {
    document.getElementById('order-modal').style.display = 'none';
}

// Показ уведомления
function showNotification(message) {
    // Создание элемента уведомления
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;
    
    // Стили для уведомления
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: var(--primary-color);
        color: white;
        padding: 15px 20px;
        border-radius: var(--border-radius);
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 3000;
        box-shadow: var(--shadow);
        animation: slideIn 0.3s ease;
    `;
    
    // Добавление уведомления на страницу
    document.body.appendChild(notification);
    
    // Удаление уведомления через 3 секунды
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
    
    // Добавление CSS анимации
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}