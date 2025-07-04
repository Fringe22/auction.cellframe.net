<script setup lang="ts">
import { fetchStaticPageBySlug } from '~/queries/static_service'

const { document } = useRoute().params

const slug = Array.isArray( document ) ? document[ 0 ] : document

const { data: staticDocument } = await useAsyncData( 
  `static-page-${ slug }`, 
  async () => {
    const staticPage = await fetchStaticPageBySlug( slug )

    return staticPage
  } )

if( staticDocument.value ) {
  useHead( {
    title: staticDocument.value.meta_title
  } )
  useSeoMeta( {
    title: staticDocument.value.meta_title,
    ogTitle: staticDocument.value.meta_title,
    description: staticDocument.value.meta_description,
    ogDescription: staticDocument.value.meta_description,
  } )
}
</script>

<template>
  <div
    v-if="staticDocument"
    class="static-page main-page page"
  >
    <div
      class="static-page__content"
      v-html="staticDocument.content"
    />
  </div>
</template>

<style lang="scss">
.static-page {
  max-width: 1095px;
  width: 100%;
  margin: 0 auto;

  @include tablet {
    padding: 30px 16px 120px 16px;
  }

  @include phone_wide {
    padding: 16px 16px 80px 16px;
  }

  h1 {
    @include h42-bold;
    margin-bottom: 56px;
  }

  h2 strong,
  h2 {
    @include h28-bold();
    margin-bottom: 24px;

    @include phone_wide {
      @include h16-semi-bold();
      margin-bottom: 20px;
    }
  }

  &__content {
    @include h16-light();

    p, ul, ol, h3, h4, h5, h6 {
      margin-bottom: 16px;

      @include phone_wide {
        margin-bottom: 12px;
      }
    }

    p strong {
      @include h20-rubik();

      @include phone_wide {
        @include h16-semi-bold();
      }
    }

    p a,
    a {
      transition: all 0.2s;
      color: $accent-secondary;

      &:hover {
        color: $primary-light-action;
      }
    }

    ul li,
    ol li {
      list-style: inside;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin: initial;
    }

    th,
    td {
      padding: 0.4em;
      border: 1px solid $primary-gray;
    }
  }
}
</style>
