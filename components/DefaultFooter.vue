<script setup lang="ts">
const navigation = [
  {
    category: 'Get started',
    title: 'Get started',
    links: [
      {
        title: 'Cellframe',
        href: 'https://cellframe.net/',
        isExternal: true,
        icon: '',
      },
      {
        title: 'Download',
        href: 'https://cellframe.net/download/',
        isExternal: true,
        icon: '',
      },
    ],
  },
  {
    category: 'Learn',
    title: 'Learn',
    links: [
      {
        title: 'Roadmap',
        href: 'https://cellframe.net/roadmap/',
        isExternal: true,
        icon: '',
      },
      {
        title: 'Team',
        href: 'https://cellframe.net/team/',
        isExternal: true,
        icon: '',
      },
      {
        title: 'Blog',
        href: 'https://cellframe.net/blog/',
        isExternal: true,
        icon: '',
      },
      {
        title: 'Changelog',
        href: 'https://cellframe.net/changelog/',
        isExternal: true,
        icon: '',
      },
      {
        title: 'Partners',
        href: 'https://cellframe.net/partnership/',
        isExternal: true,
        icon: '',
      },
      {
        title: 'FAQ',
        href: 'https://cellframe.net/faq/',
        isExternal: true,
        icon: '',
      },
    ],
  },
  {
    category: 'For developers',
    title: 'For developers',
    links: [
      {
        title: 'Documentation',
        href: 'https://wiki.cellframe.net/Cellframe+Wiki',
        isExternal: true,
        icon: '',
      },
      {
        title: 'Telegram devs channel',
        href: 'https://t.me/cellframe_dev_en',
        isExternal: true,
        icon: '',
      },
    ],
  },
  {
    category: 'Ecosystem',
    title: 'Ecosystem',
    links: [
      {
        title: 'Cellframe Bridge',
        href: 'https://bridge.cellframe.net/',
        isExternal: true,
        icon: '',
      },
      {
        title: 'VPN service',
        href: 'https://kelvpn.com/',
        isExternal: true,
        icon: '',
      },
      {
        title: 'Cellframe Shop',
        href: 'https://shop.cellframe.net/',
        isExternal: true,
        icon: '',
      },
      {
        title: 'Cellframe Vote',
        href: 'https://vote.cellframe.net/',
        isExternal: true,
        icon: '',
      },
    ],
  },
  {
    category: 'Contact us',
    title: 'Contact us',
    links: [
      {
        title: 'pr@cellframe.net',
        href: 'mailto:pr@cellframe.net',
        isExternal: true,
        icon: '',
      },
      {
        title: 'tech_support@cellframe.net',
        href: 'mailto:tech_support@cellframe.net',
        isExternal: true,
        icon: '',
      },
      {
        title: 'cellframetechsupport',
        href: 'https://t.me/cellframetechsupport',
        isExternal: true,
        icon: 'telegram',
      },
      {
        title: 'Feedback Form',
        href: 'https://cellframe.net/feedback-form/',
        isExternal: true,
      },
    ],
    socials: [
      {
        title: 'Twitter',
        href: 'https://twitter.com/cellframenet',
        icon: 'twitter',
      },
      {
        title: 'Telegram',
        href: 'https://t.me/cellframe',
        icon: 'telegram',
      },
      {
        title: 'Instagram',
        href: 'https://www.instagram.com/cellframe.network/',
        icon: 'instagram',
      },
      {
        title: 'Medium',
        href: 'https://cellframe.medium.com/',
        icon: 'medium',
      },
      {
        title: 'Gitlab',
        href: 'https://gitlab.demlabs.net/cellframe/cellframe-sdk',
        icon: 'gitlab',
      },
      {
        title: 'Youtube',
        href: 'https://www.youtube.com/c/CellframeNetwork',
        icon: 'youtube',
      },
      {
        title: 'Wiki',
        href: 'https://wiki.cellframe.net/',
        icon: 'wiki',
      },
      {
        title: 'Discord',
        href: 'https://discord.gg/AFhNmTufeG',
        icon: 'discord',
      }
    ],
  },
]
</script>

<template>
  <footer class="footer d-flex column container">
    <div class="footer__inner">
      <div class="footer__nav">
        <ul class="footer__nav-columns d-flex jc-sb w-100">
          <li
            v-for="(column, index) in navigation"
            :key="index"
          >
            <h3 class="footer__title-column h20">
              {{ column.title }}
            </h3>
            <ul class="d-flex column footer__nav-list">
              <li
                v-for="(item, i) in column.links"
                :key="i"
                class="h16-light"
              >
                <a
                  v-if="item.isExternal"
                  :href="item.href"
                  target="_blank"
                  class="link-footer d-flex al-c"
                >
                  <template v-if="item.icon">
                    <div class="social-icon d-flex al-c jc-c">
                      <NuxtIcon
                        name="telegram-small"
                        filled
                        class="d-flex al-c jc-c"
                      />
                    </div>
                  </template>
                  {{ item.title }}
                </a>
                <NuxtLink
                  v-else
                  class="link-footer d-flex al-c"
                  :to="item.href"
                >
                  {{ item.title }}
                </NuxtLink>
              </li>
              <template v-if="column.socials">
                <ul class="footer__social-list d-flex">
                  <li
                    v-for="(item, i) in column.socials"
                    :key="i"
                    class="footer__social-item"
                  >
                    <a
                      :href="item.href"
                      target="_blank"
                      class="d-flex al-c jc-c w-100 h-100"
                    >
                      <NuxtIcon
                        :name="item.icon"
                        filled
                      />
                    </a>
                  </li>
                </ul>
              </template>
            </ul>
          </li>
        </ul>
      </div>
    </div>
    <div class="footer__bottom-panel">
      <div class="footer__bottom-panel-inner">
        <p class="h16-light">
          © {{ new Date().getFullYear() }} Demlabs Inc
        </p>
      </div>
    </div>
  </footer>
</template>

<style scoped lang="scss">
.footer {
  position: relative;
  z-index: 1;
  gap: 88px;
  
  &__inner {
    padding-top: 33px;

    @include tablet {
      padding-top: 40px;
    }

    @include phone_wide {
      padding-top: 16px;
    }
  }

  &__nav-columns {
    flex-wrap: wrap;
    color: $gray-4;

    @include tablet {
      gap: 40px;
      justify-content: flex-start;
    }
  }

  &__title-column {
    color: $white;
    display: block;
    margin-bottom: 24px;
  }

  &__nav-list {
    gap: 20px;
  }

  &__social-list {
    gap: 16px;
    flex-wrap: wrap;
    max-width: 260px;
    margin-top: 12px;
  }

  &__social-item {
    border-radius: 50%;
    background: $light-black;
    width: 52px;
    height: 52px;

    &:hover {
      background: $light-black-hover;
    }
  }

  &__bottom-panel-inner {
    color: $gray-4;
    padding-bottom: 5px;

    @include phone_wide {
      text-align: center;
    }
  }
}

.social-icon {
  background-color: $white;
  border-radius: 50%;
  width: 16px;
  height: 16px;
}

.link-footer {
  gap: 10px;
  transition: all 0.2s ease;

  &:hover {
    color: $primary-light-action;
    .social-icon {
      box-shadow: 0 0 10px 0 #b3a3ff7a;
      background-color: #ccc2ff;
    }
  }
}
</style>
