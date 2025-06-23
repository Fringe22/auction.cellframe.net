<script setup>
const staticDocument = ref( null )
</script>

<template>
  <div class="static-page">
    <template v-if="staticDocument?.content">
      <div
        class="static-page__content"
        v-html="staticDocument?.content"
      />
    </template>
    <template v-else>
      <div class="static-page__empty-document-nav">
        <div class="static-page__empty-document-text h56 t-c">
          Document not found
        </div>
      </div>
    </template>
  </div>
</template>

<style lang="scss">
.static-page {
  max-width: 1095px;
  width: 100%;
  margin: 0 auto;
  padding: 40px 16px 160px 16px;

  @include tablet {
    padding: 30px 16px 120px 16px;
  }

  @include phone_wide {
    padding: 16px 16px 80px 16px;
  }

  h2 strong, h2 {
    @include h28-bold();
    margin-bottom: 24px;

    @include phone_wide {
      @include h16-semi-bold();
      margin-bottom: 20px;
    }
  }

  &__content {
    @include h16-light();

    p {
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

    p a, a {
      transition: all 0.2s;

      &:hover {
        color: $primary;
      }
    }

    ul li {
      list-style: inside;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin: initial;
    }

    th, td {
      padding: .4em;
      border: 1px solid $primary-gray;
    }
  }
}

</style>
