import { localeInterface } from "./localeInterface"

const locale_en: localeInterface = {
  locale: "en",
  frontpage: {
    watch_or_stream: "Watch or stream",

    toggle_watch: "Watch",
    toggle_stream: "Stream",

    stream_input_label: "Stream key",
    stream_input_placeholder_share: "Name for your stream",
    stream_input_placeholder_join: "Key of the stream",

    stream_button_stream_start: "Set up stream",
    stream_button_stream_join: "Watch",
  },

  available_streams: {
    title: "Live now",
    no_streams_message: "Nobody is live",
    search: "Search streams",
    no_match: "No stream matches",
    status_disabled: "This server does not list its streams. Use a key.",
    viewers: "viewers",
    loading: "Loading",
  },

  navigation: {
    streams: "Streams",
    statistics: "Statistics",
    language: "Language",
    theme: "Theme",
    theme_auto: "Follow my device",
    theme_kompas_light: "Kompas light",
    theme_kompas_dark: "Kompas dark",
    theme_light: "Light",
    theme_dark: "Dark",
  },

  statistics: {
    title: "Statistics",
    no_statistics_available: "Nobody is live",
    no_sessions: "No viewers",
    search: "Search streams",
    no_match: "No stream matches",

    filter_all: "All",
    filter_watched: "Watched",
    filter_loss: "Losing packets",

    live: "Live",
    uptime: "Uptime",
    viewers: "Viewers",
    incoming: "In",
    outgoing: "Out",
    loss: "Packets lost",
    last_key_frame: "Last key frame",
    ago: "ago",
    incoming_chart: "Incoming video, last 10 minutes",
    collecting: "Collecting data",

    video: "Video",
    audio: "Audio",
    tracks: "Tracks",
    track: "Track",
    no_tracks: "No tracks",

    button_watch_stream: "Watch",

    viewer: "Viewer",
    layer: "Layer",
    bitrate: "Bitrate",
    packets_received: "Received",
    packets_dropped: "Dropped",
    packets_written: "Sent",
  },

  player_header: {
    error: "Error",
    success: "Success",
    warning: "Warning",

    mediaAccessError_default: "Could not access your media devices",
    mediaAccessError_noMediaDevices: "MediaDevices API was not found. Publishing in Broadcast Box requires HTTPS",
    mediaAccessError_notAllowedError: "You can't publish stream using your camera, access has been disabled.",
    mediaAccessError_notFoundError: "Seems like you don't have camera. Or the access to it is blocked\nCheck camera settings, browser permissions and system permissions.",

    connection_established: "Live: Currently streaming to",
    connection_disconnected: "WebRTC has disconnected or failed to connect at all",
    connection_failed: "Failed to start Broadcast Box session",
    connection_has_packetloss: "WebRTC is experiencing packet loss",

    publish_screen: "Publish Screen/Window/Tab",
    publish_webcam: "Publish Webcam",

    button_end_stream: "End stream"
  },

  player_page: {
    cinema_mode_disable: "Disable cinema mode",
    cinema_mode_enable: "Enable cinema mode",

    modal_add_stream_title: "Add stream",
    modal_add_stream_message: "Insert stream key to add to multi stream",
    modal_add_stream_placeholder: "Insert the key of the stream you want to add",
  },

  player: {
    message_is_not_online: "is not currently streaming",
    message_loading_video: "Loading video",
    message_error: "Error",

    stream_status_offline: "Offline"
  },

  stream_status: {
    message_current_viewers: "Current Viewers"
  },

  profile_settings: {
    title: "Profile Settings",
    subTitle: "Configure streaming profile",

    toggle_stream_privacy_label: "Privacy",
    toggle_stream_privacy_title_left: "Private",
    toggle_stream_privacy_title_right: "Public",

    input_motd_label: "Message of the Day",
    button_save_label: "Save"
  },

  admin_login: {
    login_input_dialog_title: "Login",
    login_input_dialog_message: "Insert admin token to log in",
    login_input_dialog_placeholder: "Insert admin token to log in",
    error_message_login_failed: "Login failed",

    button_login_text: "Login"
  },

  admin_page: {
    title: "Admin Portal",
    menu_api: "API",
    menu_logging: "Logging",
    menu_logout: "Logout",
    menu_profiles: "Profiles",
    menu_settings: "Settings",
    menu_status: "Status"
  },

  admin_page_api: {
    title: "API Settings",
    table_header_setting_name: "Setting",
    table_header_value: "Value"
  },

  admin_page_logging: {
    search: "Search",
    title: "Logging",
    table_header_setting_name: "Setting",
    table_header_value: "Value"
  },

  admin_page_profiles: {
    search: "Search",
    title: "Profiles Overview",

    add_profile_modal_title: "Add Profile",
    add_profile_modal_message: "Insert a key to add a new stream",
    add_profile_modal_placeholder: "Write new stream key here",

    remove_profile_modal_title: "Remove Profile",
    remove_profile_modal_message: "Are you sure you would like to remove",

    table_header_stream_key: "Stream Key",
    table_header_is_public: "Is Public",
    table_header_motd: "Motd",
    table_header_token: "Token",

    button_add_profile: "Add profile",

    yes: "Yes",
    no: "No"
  },

  admin_page_status_page: {
    search: "Search",
    title: "Stream Status Overview",

    table_header_stream_key: "Stream Key",
    table_header_is_public: "Is Public",
    table_header_video_tracks: "Video Tracks",
    table_header_audio_tracks: "Audio Tracks",
    table_header_sessions: "Sessions",
    table_header_total_packets: "Total Packets",

    yes: "yes",
    no: "no"
  },

  shared_component_card: {
    button_accept: "Accept"
  },
  shared_component_text_input_modal: {
    button_accept: "Accept",
    button_close: "Close"
  },
  shared_component_text_input_dialog: {
    button_accept: "Accept"
  },

  chat: {
    title: "Chat",
    placeholder_input: "Write a message",
    button_reaction_title: "Send reaction",
    button_change_display_name_title: "Change display name",
    button_send_title: "Send message",
    status_connecting: "connecting",
    status_connected: "connected",
    status_error: "error",
    status_disconnected: "disconnected",
    no_messages_yet: "No chat messages yet.",
    error_failed_to_connect: "Failed to connect chat",
    error_not_connected: "Chat is not connected",
    error_failed_to_send: "Failed to send message",
    modal_display_name_title: "Display name",
    modal_display_name_message: "Set your display name for chat",
    modal_display_name_placeholder: "Enter display name",
    button_emoji_title: "Emojis and emotes",
    emoji_search_placeholder: "Search emojis",
    emoji_tab_emoji: "Emoji",
    emoji_tab_emotes: "Emotes",
    emoji_no_results: "Nothing found",
    emotes_not_configured: "No 7TV, BetterTTV or FrankerFaceZ emotes are available for this stream.",
    error_rate_limited: "You are sending messages too fast",
    emoji_tab_gifs: "GIFs",
    emote_search_placeholder: "Search emotes on 7TV, BetterTTV and FFZ",
    picker_frequently_used: "Frequently used",
    emotes_channel: "Channel emotes",
    emotes_matching: "Matching emotes",
    emotes_search_results: "From 7TV, BetterTTV and FrankerFaceZ",
    emotes_searching: "Searching…",
    emotes_search_hint: "Type to search emotes on 7TV, BetterTTV and FrankerFaceZ.",
    gifs_disabled: "GIFs are not enabled on this server.",
    gif_link_placeholder: "Paste a GIF link",
    gif_add: "Add",
    gif_host_not_allowed: "GIFs from this site are not allowed here.",
    gif_link_not_found: "Couldn't find a GIF at this link. Right-click the GIF and copy its image address instead.",
    gif_search_placeholder: "Search GIFs",
    gifs_trending: "Trending",
    gifs_search_results: "Results",
    gifs_powered_by: "Powered by {providers}",
    gif_press_enter_search: "Press Enter to also search {providers}",
    gifs_latest: "Latest from {source}",
    gif_search_limited: "{providers} search is paused for a while, too many searches this hour.",
    button_reaction_hold_hint: "Click to react, hold to choose a reaction",
  },
  clips: {
    title: "Clips",
    button_toggle_title: "Show clips",
    button_create_title: "Create clip",
    no_clips_yet: "No clips yet. Use the scissors while the stream is live to make one.",
    loading: "Loading clips…",
    error_loading: "Could not load clips",
    button_download: "Download",
    button_copy_link: "Copy link",
    link_copied: "Link copied",
    button_delete: "Delete",
    confirm_delete: "Delete this clip?",
    editor_title: "Create clip",
    editor_preparing: "Grabbing the last minutes of the stream…",
    editor_selection: "Selection",
    editor_start: "Start",
    editor_end: "End",
    editor_length: "Length",
    editor_max_length: "Clips can be at most {seconds} seconds long",
    editor_preview_selection: "Play selection",
    editor_title_label: "Title",
    editor_title_placeholder: "Leave empty to use the date and time",
    editor_publish: "Publish clip",
    editor_publishing: "Publishing…",
    editor_cancel: "Cancel",
    editor_close: "Close",
    editor_published: "Clip published!",
    editor_preview_unsupported: "Your browser can't preview this clip, but you can still select a range and publish it.",
    error_nothing_recorded: "Nothing to clip yet, the stream has to be live for a few seconds first.",
    error_rate_limited: "You are making clips too fast, try again in a few seconds.",
    error_draft_expired: "This clip draft expired, please create a new clip.",
    error_generic: "Something went wrong while creating the clip.",
  },

  reactions: {
    button_title: "React",
  },
}
export default locale_en
