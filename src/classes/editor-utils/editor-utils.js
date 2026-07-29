const _NARY_INFO_SCHEMA = {
  selector: {
    select: {
      mode: "dropdown",
      options: [
        { value: "name", label: "Name" },
        { value: "state", label: "State" },
        { value: "last-changed", label: "Last Changed" },
        { value: "last-updated", label: "Last Updated" },
        { value: "none", label: "None" }
      ]
    }
  }
}

export const getPrimaryInfoSchema = () => {
  return {
    ..._NARY_INFO_SCHEMA,
    ...{
      name: "primary_info",
      label: "Primary Info"
    }
  };
}

export const getSeciondaryInfoSchema = () => {
  return {
    ..._NARY_INFO_SCHEMA,
    ...{
      name: "secondary_info",
      label: "Secondary Info"
    }
  };
}

export const getIconSelectorSchema = () => {
  return {
    name: "icon",
    selector: { icon: {} }
  };
}

export const getIconColorSelectorSchema = () => {
  return {
    name: "icon_color",
    label: "Icon Color",
    selector: { "ui-color": {} }
  };
}

export const getLayoutSchema = () => {
  return {
    name: "layout",
    selector: {
      select: {
        mode: "dropdown",
        options: [
          { value: "default", label: "Default" },
          { value: "horizontal", label: "Horizontal" },
          { value: "vertical", label: "Vertical" }
        ]
      }
    }
  };
}

export const getTapActionSchema = () => {
  return {
    name: "tap_action",
    selector: { ui_action: {} },
  };
}

export const getHoldActionSchema = () => {
  return {
    name: "hold_action",
    selector: { ui_action: {} },
  };
}

export const getDoubleTapActionSchema = () => {
  return {
    name: "double_tap_action",
    selector: { ui_action: {} },
  };
}

export const getIconTapActionSchema = () => {
  return {
    name: "icon_tap_action",
    selector: { ui_action: {} },
  };
}