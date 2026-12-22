export type localeTypes = "en" | "da"

export interface localeInterface {
  locale: localeTypes,
  frontpage: {
    watch_or_stream: string,

    toggle_watch: string,
    toggle_stream: string,

    stream_input_label: string,
    stream_input_placeholder_share: string,
    stream_input_placeholder_join: string,

    stream_button_stream_start: string,
    stream_button_stream_join: string,
  },

  available_streams: {
    title: string,
    no_streams_message: string,
    search: string,
    no_match: string,
    status_disabled: string,
    viewers: string,
    loading: string,
  },

  navigation: {
    streams: string,
    statistics: string,
    language: string,
    theme: string,
    theme_auto: string,
    theme_kompas_light: string,
    theme_kompas_dark: string,
    theme_light: string,
    theme_dark: string,
  },

  statistics: {
    title: string,
    no_statistics_available: string,
    no_sessions: string,
    search: string,
    no_match: string,

    filter_all: string,
    filter_watched: string,
    filter_loss: string,

    live: string,
    uptime: string,
    viewers: string,
    incoming: string,
    outgoing: string,
    loss: string,
    last_key_frame: string,
    ago: string,
    incoming_chart: string,
    collecting: string,

    video: string,
    audio: string,
    tracks: string,
    track: string,
    no_tracks: string,

    button_watch_stream: string,

    viewer: string,
    layer: string,
    bitrate: string,
    packets_received: string,
    packets_dropped: string,
    packets_written: string,
  },

  player_header: {
    error: string,
    warning: string,
    success: string,

    mediaAccessError_noMediaDevices: string,
    mediaAccessError_notFoundError: string,
    mediaAccessError_notAllowedError: string,
    mediaAccessError_default: string,

    connection_established: string,
    connection_disconnected: string,
    connection_failed: string,
    connection_has_packetloss: string,

    publish_screen: string,
    publish_webcam: string,

    button_end_stream: string,
  },

  player_page: {
    modal_add_stream_title: string,
    modal_add_stream_message: string,
    modal_add_stream_placeholder: string,

    cinema_mode_enable: string,
    cinema_mode_disable: string,
  },
  player: {
    message_is_not_online: string,
    message_loading_video: string,
    message_error: string,

    stream_status_offline: string,
  },
  stream_status: {
    message_current_viewers: string
  },

  profile_settings: {
    title: string,
    subTitle: string,

    input_motd_label: string,

    toggle_stream_privacy_label: string
    toggle_stream_privacy_title_left: string
    toggle_stream_privacy_title_right: string

    button_save_label: string
  },

  shared_component_text_input_dialog: {
    button_accept: string;
  },

  shared_component_text_input_modal: {
    button_accept: string;
    button_close: string;
  },

  shared_component_card: {
    button_accept: string;
  },

  admin_login: {
    login_input_dialog_title: string,
    login_input_dialog_message: string,
    login_input_dialog_placeholder: string,

    error_message_login_failed: string

    button_login_text: string
  },

  admin_page: {
    title: string,

    menu_status: string,
    menu_profiles: string,
    menu_api: string,
    menu_logging: string,
    menu_settings: string,
    menu_logout: string
  },

  admin_page_api: {
    title: string,

    table_header_setting_name: string,
    table_header_value: string,
  },

  admin_page_logging: {
    search: string,
    title: string,

    table_header_setting_name: string,
    table_header_value: string,
  },

  admin_page_profiles: {
    search: string,
    title: string,

    add_profile_modal_title: string,
    add_profile_modal_message: string,
    add_profile_modal_placeholder: string,

    remove_profile_modal_title: string,
    remove_profile_modal_message: string,

    table_header_stream_key: string,
    table_header_is_public: string,
    table_header_motd: string,
    table_header_token: string,

    button_add_profile: string,

    yes: string,
    no: string
  },

  admin_page_status_page: {
    search: string,
    title: string,

    table_header_stream_key: string,
    table_header_is_public: string,
    table_header_video_tracks: string,
    table_header_audio_tracks: string,
    table_header_sessions: string,
    table_header_total_packets: string,

    yes: string,
    no: string

  },

  chat: {
    title: string,
    placeholder_input: string,
    button_reaction_title: string,
    button_change_display_name_title: string,
    button_send_title: string,
    status_connecting: string,
    status_connected: string,
    status_error: string,
    status_disconnected: string,
    no_messages_yet: string,
    error_failed_to_connect: string,
    error_not_connected: string,
    error_failed_to_send: string,
    modal_display_name_title: string,
    modal_display_name_message: string,
    modal_display_name_placeholder: string,
    button_emoji_title: string,
    emoji_search_placeholder: string,
    emoji_tab_emoji: string,
    emoji_tab_emotes: string,
    emoji_no_results: string,
    emotes_not_configured: string,
    error_rate_limited: string,
    emoji_tab_gifs: string,
    emote_search_placeholder: string,
    picker_frequently_used: string,
    emotes_channel: string,
    emotes_matching: string,
    emotes_search_results: string,
    emotes_searching: string,
    emotes_search_hint: string,
    gifs_disabled: string,
    gif_link_placeholder: string,
    gif_add: string,
    gif_host_not_allowed: string,
    gif_link_not_found: string,
    gif_search_placeholder: string,
    gifs_trending: string,
    gifs_search_results: string,
    gifs_powered_by: string,
    gif_press_enter_search: string,
    gifs_latest: string,
    gif_search_limited: string,
    button_reaction_hold_hint: string,
  },
  clips: {
    title: string,
    button_toggle_title: string,
    button_create_title: string,
    no_clips_yet: string,
    loading: string,
    error_loading: string,
    button_download: string,
    button_copy_link: string,
    link_copied: string,
    button_delete: string,
    confirm_delete: string,
    editor_title: string,
    editor_preparing: string,
    editor_selection: string,
    editor_start: string,
    editor_end: string,
    editor_length: string,
    editor_max_length: string,
    editor_preview_selection: string,
    editor_title_label: string,
    editor_title_placeholder: string,
    editor_publish: string,
    editor_publishing: string,
    editor_cancel: string,
    editor_close: string,
    editor_published: string,
    editor_preview_unsupported: string,
    error_nothing_recorded: string,
    error_rate_limited: string,
    error_draft_expired: string,
    error_generic: string,
  },

  reactions: {
    button_title: string,
  },
}
