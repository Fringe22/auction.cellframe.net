# Nuxt Minimal Starter

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.

## Правила форматирования атрибутов

В проекте настроены правила ESLint и Prettier для автоматического форматирования атрибутов в Vue шаблонах:

### Настройки отступов:
- **Используются пробелы** (2 пробела) для лучшего отображения в GitLab и других веб-интерфейсах
- Настройки применяются ко всем файлам: `.vue`, `.ts`, `.js`

### Настройки запятых:
- **Trailing commas опциональны** - разрешены, но не обязательны
- ESLint: `comma-dangle: 'only-multiline'` (разрешает, но не требует)
- Prettier: `trailingComma: 'none'` (не добавляет автоматически)
- Можно писать как с запятыми, так и без них - обе варианта валидны

### Правила ESLint для Vue атрибутов:
- `vue/max-attributes-per-line`: максимум 2 атрибута в одной строке для однострочных элементов, 1 атрибут для многострочных элементов
- `vue/first-attribute-linebreak`: первый атрибут переносится на новую строку в многострочных элементах
- `vue/html-indent`: отступы в 2 пробела для HTML в Vue шаблонах
- `vue/script-indent`: отступы в 2 пробела для скриптов в Vue компонентах

### Команды для форматирования:
```bash
# Форматирование всех файлов
npm run format

# Форматирование только Vue файлов  
npm run format:vue

# Проверка и исправление ESLint ошибок
npm run lint:fix

# Комплексное форматирование
npm run format:all
```

### Пример форматирования:
```vue
<!-- До -->
<DefaultButton v-if="!walletStore.getWalletId" size="xs" @click="connectWallet">

<!-- После -->
<DefaultButton
  v-if="!walletStore.getWalletId"
  size="xs" 
  @click="connectWallet"
>
```

### Пример с запятыми (оба варианта валидны):
```javascript
// ✅ Без запятых - валидно
const config = {
  useTabs: false,
  tabWidth: 2,
  semi: false
}

// ✅ С запятыми - тоже валидно  
const config2 = {
  useTabs: false,
  tabWidth: 2,
  semi: false,
}

// ✅ Массивы - оба варианта ОК
const items1 = ['item1', 'item2', 'item3']
const items2 = ['item1', 'item2', 'item3',]
```

### Настройки VSCode:
При использовании Shift+Option+F (или Shift+Alt+F на Windows) в VSCode, атрибуты будут автоматически форматироваться с правильными отступами в 2 пробела.
