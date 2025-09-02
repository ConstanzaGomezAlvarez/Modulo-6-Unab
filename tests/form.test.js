import { mount } from "@vue/test-utils"
import { describe, it, expect } from "vitest"
import Form from "../src/components/Form.vue"

describe("Form.vue", () => {
  it("muestra error si el nombre es muy corto", async () => {
    const wrapper = mount(Form, { props: { name: "", email: "", age: "" } })
    await wrapper.find("#name").setValue("A")
    wrapper.find("button.btn-primary").trigger("click")
    expect(wrapper.html()).toContain("Ingresa al menos 2 caracteres.")
  })
})