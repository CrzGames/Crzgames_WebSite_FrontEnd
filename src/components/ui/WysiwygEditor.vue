<template>
  <div
    class="grid rounded-md border-2 bg-zinc-900"
    :class="focused ? 'border-amber-400' : 'border-zinc-500 hover:border-zinc-400'"
  >
    <div
      ref="editorRef"
      class="overflow-wrap h-64 overflow-auto rounded-b border border-gray-300"
      style="position: inherit"
    />
  </div>
</template>

<script lang="ts" setup>
import { onMounted, ref, watch } from 'vue'
import QuillEditor from 'quill'
import DOMPurify from 'dompurify'

/* PROPS */
const props = defineProps({
  value: {
    type: String,
    default: '',
  },
})

/* REFS */
const editor = ref(null as QuillEditor | null)
const editorRef = ref(null as HTMLDivElement | null)
const focused = ref(false)

/* EMIT */
const emit = defineEmits(['input'])

/* LIFECYCLE */
onMounted(() => {
  if (editorRef.value instanceof HTMLElement) {
    editor.value = new QuillEditor(editorRef.value, {
      theme: 'snow',
      modules: {
        toolbar: [
          ['bold', 'italic', 'underline', 'strike'],
          ['blockquote'],
          [{ header: 1 }, { header: 2 }],
          [{ list: 'ordered' }, { list: 'bullet' }],
          [{ script: 'sub' }, { script: 'super' }],
          [{ indent: '-1' }, { indent: '+1' }],
          [{ size: ['small', false, 'large', 'huge'] }],
          [{ header: [1, 2, 3, 4, 5, 6, false] }],
          [{ color: [] }, { background: [] }],
          [{ align: [] }],
          ['clean'],
          ['link'],
        ],
      },
    })

    // Event selection
    editor.value?.on('selection-change', function (range) {
      focused.value = !!range
    })
    // Event keyup
    editor.value?.on('text-change', () => {
      emit('input', editor.value?.root.innerHTML || '')
    })
    // Set content
    if (props.value) {
      setContent(props.value)
    }
  }
})

/* METHODS */
const setContent = (htmlDescription: string) => {
  if (editor.value && htmlDescription !== editor.value?.root?.innerHTML) {
    editor.value.root.innerHTML = DOMPurify.sanitize(htmlDescription, {
      USE_PROFILES: { html: true },
    })
  }
}

/* WATCHERS */
watch(
  () => props.value,
  (newVal: string) => {
    setContent(newVal)
  },
)
</script>

<style>
@import url('quill/dist/quill.snow.css');

.ql-container {
  font-family: inherit;
  font-size: 14px;
}

.ql-toolbar.ql-snow {
  border-top-left-radius: 6px;
  border-top-right-radius: 6px;
  border-top: 0;
  border-left: 0;
  border-right: 0;
  border-bottom-color: rgb(98, 98, 111);
}

.ql-container.ql-snow {
  border-bottom: 0;
  border-left: 0;
  border-right: 0;
}

.ql-snow .ql-stroke {
  stroke: rgb(98, 98, 111);
}

.ql-snow .ql-fill,
.ql-snow .ql-stroke.ql-fill {
  fill: rgb(98, 98, 111);
}

.ql-snow .ql-picker {
  color: rgb(98, 98, 111);
}
</style>
