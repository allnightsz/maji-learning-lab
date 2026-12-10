<template>
    <div class="codeEditor">
      <web-ide type="training" starter="parcel" redirectUrl="/mycourse/course/trainingPath"></web-ide>
    </div>
</template>

<script>
import WebIde from '@/components/WebIde'
export default {
  data() {
    return {
    }
  },
  components: {
    WebIde
  }
}
</script>

<style lang="scss" scoped>
.codeEditor{
  height: 100%;
  overflow: hidden;
  iframe{
    border: none;
    height: 100%;
    width: 100%;
  }
}
</style>
