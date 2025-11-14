<!DOCTYPE html>
<!-- saved from url=(0054)https://github.com/karl-sketch/DAP/blob/main/script.js -->
<html lang="en" data-color-mode="auto" data-light-theme="light" data-dark-theme="dark" data-a11y-animated-images="system" data-a11y-link-underlines="true" data-js-focus-visible="" data-turbo-loaded=""><head><meta http-equiv="Content-Type" content="text/html; charset=UTF-8"><style type="text/css">.turbo-progress-bar {
  position: fixed;
  display: block;
  top: 0;
  left: 0;
  height: 3px;
  background: #0076ff;
  z-index: 2147483647;
  transition:
    width 300ms ease-out,
    opacity 150ms 150ms ease-in;
  transform: translate3d(0, 0, 0);
}
</style><style>
:root {
  --fontStack-monospace: "Monaspace Neon", ui-monospace, SFMono-Regular, SF Mono, Menlo, Consolas, Liberation Mono, monospace !important;
}
</style>




  
    
  
  
  
  
  
  

  

  <link crossorigin="anonymous" media="all" rel="stylesheet" href="./script_files/light-8e973f836952.css"><link crossorigin="anonymous" media="all" rel="stylesheet" href="./script_files/dark-4bce7af39e21.css"><link data-color-theme="light_high_contrast" crossorigin="anonymous" media="all" rel="stylesheet" data-href="https://github.githubassets.com/assets/light_high_contrast-34b642d57214.css"><link data-color-theme="light_colorblind" crossorigin="anonymous" media="all" rel="stylesheet" data-href="https://github.githubassets.com/assets/light_colorblind-54be93e666a7.css"><link data-color-theme="light_colorblind_high_contrast" crossorigin="anonymous" media="all" rel="stylesheet" data-href="https://github.githubassets.com/assets/light_colorblind_high_contrast-8ae7edf5489c.css"><link data-color-theme="light_tritanopia" crossorigin="anonymous" media="all" rel="stylesheet" data-href="https://github.githubassets.com/assets/light_tritanopia-84d50df427c0.css"><link data-color-theme="light_tritanopia_high_contrast" crossorigin="anonymous" media="all" rel="stylesheet" data-href="https://github.githubassets.com/assets/light_tritanopia_high_contrast-a80873375146.css"><link data-color-theme="dark_high_contrast" crossorigin="anonymous" media="all" rel="stylesheet" data-href="https://github.githubassets.com/assets/dark_high_contrast-ad512d3e2f3b.css"><link data-color-theme="dark_colorblind" crossorigin="anonymous" media="all" rel="stylesheet" data-href="https://github.githubassets.com/assets/dark_colorblind-d152d6cd6879.css"><link data-color-theme="dark_colorblind_high_contrast" crossorigin="anonymous" media="all" rel="stylesheet" data-href="https://github.githubassets.com/assets/dark_colorblind_high_contrast-fa4060c1a9da.css"><link data-color-theme="dark_tritanopia" crossorigin="anonymous" media="all" rel="stylesheet" data-href="https://github.githubassets.com/assets/dark_tritanopia-d7bad0fb00bb.css"><link data-color-theme="dark_tritanopia_high_contrast" crossorigin="anonymous" media="all" rel="stylesheet" data-href="https://github.githubassets.com/assets/dark_tritanopia_high_contrast-4a0107c0f60c.css"><link data-color-theme="dark_dimmed" crossorigin="anonymous" media="all" rel="stylesheet" data-href="https://github.githubassets.com/assets/dark_dimmed-045e6b6ac094.css"><link data-color-theme="dark_dimmed_high_contrast" crossorigin="anonymous" media="all" rel="stylesheet" data-href="https://github.githubassets.com/assets/dark_dimmed_high_contrast-5de537db5e79.css">

  <style type="text/css">
    :root {
      --tab-size-preference: 4;
    }

    pre, code {
      tab-size: var(--tab-size-preference);
    }
  </style>

    <link crossorigin="anonymous" media="all" rel="stylesheet" href="./script_files/primer-primitives-15839d47b75d.css">
    <link crossorigin="anonymous" media="all" rel="stylesheet" href="./script_files/primer-a5c85403da8c.css">
    <link crossorigin="anonymous" media="all" rel="stylesheet" href="./script_files/global-abde950b7df1.css">
    <link crossorigin="anonymous" media="all" rel="stylesheet" href="./script_files/github-490b3f68bf33.css">
  <link crossorigin="anonymous" media="all" rel="stylesheet" href="./script_files/repository-5d735668c600.css">
<link crossorigin="anonymous" media="all" rel="stylesheet" href="./script_files/code-9c9b8dc61e74.css">

  

  <script type="application/json" id="client-env">{"locale":"en","featureFlags":["actions_custom_images_public_preview_visibility","actions_custom_images_storage_billing_ui_visibility","actions_enable_snapshot_keyword","actions_image_version_event","alternate_user_config_repo","api_insights_show_missing_data_banner","attestations_filtering","attestations_sorting","billing_hard_budget_limits_for_licenses","client_version_header","codespaces_prebuild_region_target_update","contentful_lp_footnotes","copilot_agent_cli_public_preview","copilot_agent_task_list_v2","copilot_agent_tasks_btn_code_nav","copilot_agent_tasks_btn_code_view","copilot_agent_tasks_btn_code_view_lines","copilot_agent_tasks_btn_repo","copilot_api_agentic_issue_marshal_yaml","copilot_api_draft_issues_with_dependencies","copilot_api_github_draft_update_issue_skill","copilot_capi_error_response_telemetry","copilot_chat_agents_empty_state","copilot_chat_attach_multiple_images","copilot_chat_disable_model_picker_while_streaming","copilot_chat_file_redirect","copilot_chat_input_commands","copilot_chat_opening_thread_switch","copilot_chat_reduce_quota_checks","copilot_chat_search_bar_redirect","copilot_chat_selection_attachments","copilot_chat_vision_in_claude","copilot_chat_vision_preview_gate","copilot_coding_agent_task_response","copilot_custom_copilots","copilot_custom_copilots_feature_preview","copilot_duplicate_thread","copilot_extensions_hide_in_dotcom_chat","copilot_extensions_removal_on_marketplace","copilot_features_raycast_logo","copilot_file_block_ref_matching","copilot_free_to_paid_telem","copilot_ftp_hyperspace_upgrade_prompt","copilot_ftp_settings_upgrade","copilot_ftp_upgrade_to_pro_from_models","copilot_ftp_your_copilot_settings","copilot_immersive_structured_model_picker","copilot_immersive_task_hyperlinking","copilot_immersive_task_within_chat_thread","copilot_insights_column_chart_axis_legibility_fix","copilot_insights_public_preview","copilot_insights_usage_export_ndjson","copilot_issue_list_show_more","copilot_no_floating_button","copilot_org_policy_page_focus_mode","copilot_pipes_github_graphql_nodes","copilot_premium_request_quotas","copilot_read_shared_conversation","copilot_security_alert_assignee_options","copilot_share_active_subthread","copilot_spaces_as_attachments","copilot_spaces_ga","copilot_spark_empty_state","copilot_spark_loading_webgl","copilot_spark_progressive_error_handling","copilot_spark_use_billing_headers","copilot_stable_conversation_view","copilot_swe_agent_progress_commands","copilot_swe_agent_use_subagents","copilot_workbench_agent_seed_tool","copilot_workbench_agent_user_edit_awareness","copilot_workbench_cache","copilot_workbench_preview_analytics","copilot_workbench_use_single_prompt","deployment_record_api","direct_to_salesforce","disable_dashboard_universe_2025_private_preview","dotcom_chat_client_side_skills","failbot_report_error_react_apps_on_page","fetch_graphql_improved_error_serialization","fgpat_permissions_selector_redesign","ghost_pilot_confidence_truncation_25","ghost_pilot_confidence_truncation_40","global_search_multi_orgs","global_sso_banner","global_sso_banner_dismiss_dialog","hpc_improve_dom_insertion_observer","hyperspace_2025_logged_out_batch_1","hyperspace_nudges_universe25","hyperspace_nudges_universe25_post_event","initial_per_page_pagination_updates","inp_reduced_threshold","insert_before_patch","issue_fields_report_usage","issues_expanded_file_types","issues_lazy_load_comment_box_suggestions","issues_react_blur_item_picker_on_close","issues_react_bots_timeline_pagination","issues_react_include_bots_in_pickers","issues_react_prohibit_title_fallback","issues_react_remove_placeholders","issues_report_sidebar_interactions","issues_sticky_sidebar","item_picker_issue_type_tsq_migration","item_picker_label_tsq_migration","item_picker_search_cancellation","kb_convert_to_space","kb_semantic_api_migration","lifecycle_label_name_updates","link_contact_sales_swp_marketo","marketing_pages_search_explore_provider","mcp_registry_install","memex_default_issue_create_repository","memex_grouped_by_edit_route","memex_mwl_filter_field_delimiter","memex_roadmap_drag_style","mission_control_use_body_html","new_traffic_page_banner","open_agent_session_in_vscode_stable","pinned_issue_fields","pr_sfv_new_diff_fetch","primer_react_segmented_control_tooltip","primer_react_unified_portal_root","projects_assignee_max_limit","react_fetch_graphql_ignore_expected_errors","record_sso_banner_metrics","remove_child_patch","repos_insights_remove_new_url","repository_suggester_elastic_search","ruleset_deletion_confirmation","sample_network_conn_type","scheduled_reminders_updated_limits","site_features_copilot_universe","site_homepage_collaborate_video","site_homepage_contentful","site_homepage_eyebrow_banner","site_homepage_universe_animations","site_msbuild_webgl_hero","spark_agent_max_output_tokens_error","spark_fix_rename","spark_force_push_after_checkout","spark_improve_image_upload","spark_kv_encocoded_keys","spark_show_data_access_on_publish","spark_sync_repository_after_iteration","viewscreen_sandbox","webp_support","workbench_store_readonly"],"login":"lizamiebenzal79-gif","copilotApiOverrideUrl":"https://api.individual.githubcopilot.com"}</script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/wp-runtime-3d1179b0b0f8.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/913-ca2305638c53.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/6488-de87864e6818.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/environment-6bd9f830d320.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/11683-aa3d1ebe6648.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/43784-4652ae97a661.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/4712-809eac2badf7.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/74911-6a311b93ee8e.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/81028-48d27a9dcbb7.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/91853-b5d2e5602241.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/78143-31968346cf4c.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/52430-c46e2de36eb2.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/github-elements-58ce2f7131a5.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/element-registry-4f54a8db10dc.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/28546-ee41c9313871.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/17688-a9e16fb5ed13.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/2869-a4ba8f17edb3.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/70191-5122bf27bf3e.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/7332-9a7cba14a8ba.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/3200-a7d4487d8022.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/95964-b27baff007f7.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/89708-adb89ad4eedf.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/51519-dc0d4e14166a.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/7534-44b89d9287f7.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/96384-750ef5263abe.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/19718-676a65610616.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/behaviors-7eee0cba111e.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/48011-5b6f71a93de7.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/notifications-global-eb21f5b0029d.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/39713-8508e9483898.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/45688-b093405a7bf6.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/90787-24df04444067.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/codespaces-9f0a42ea762f.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/23387-1b12da426b92.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/72568-d9b14327a489.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/20065-de16f7379718.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/repositories-b0b9300a3121.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/53996-5a7cf1bdd2cd.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/code-menu-26fed944c925.js.download" defer="defer"></script>
  
  <link crossorigin="anonymous" media="all" rel="stylesheet" href="./script_files/primer-react.2ed7297523f7a189873b.module.css">
<link crossorigin="anonymous" media="all" rel="stylesheet" href="./script_files/notifications-subscriptions-menu.933100a30c03fd4e8ae4.module.css">


  



  
  
  
  

    
  


  


    


  
  

  
  

    



  

  




    

  

    

    

      

      

    
    
    

      
  
  


      
      


      


      
      
      

        


  <meta http-equiv="x-pjax-version" content="2d90ffa7e6bee9405554a418bbe74a975af74bdc5674565b7a3f35019cccec57" data-turbo-track="reload">
  <meta http-equiv="x-pjax-csp-version" content="21a43568025709b66240454fc92d4f09335a96863f8ab1c46b4a07f6a5b67102" data-turbo-track="reload">
  <meta http-equiv="x-pjax-css-version" content="64aa48ca69ddc4d1267863e96c8a5c11e0cb33842931f16e1441b54a84bcc1ad" data-turbo-track="reload">
  <meta http-equiv="x-pjax-js-version" content="8f803db70082aac91a333ff64b00bd9cceaaa482ef105994b85d550b14fc5671" data-turbo-track="reload">

  

      
  

  



      


    


  

  

  
  

  
  
  





  

  <link rel="stylesheet" type="text/css" href="./script_files/47657.8050999de9202f04fc44.module.css" crossorigin="anonymous"><link rel="stylesheet" type="text/css" href="./script_files/14814.29aaeaafa90f007c6f61.module.css" crossorigin="anonymous"><link rel="stylesheet" type="text/css" href="./script_files/24291.933100a30c03fd4e8ae4.module.css" crossorigin="anonymous"><link rel="stylesheet" type="text/css" href="./script_files/86427.a6b6b0e7cc0a5e5c6f13.module.css" crossorigin="anonymous"><link rel="stylesheet" type="text/css" href="./script_files/1650.9d926f69ee309a45d0df.module.css" crossorigin="anonymous"><link rel="stylesheet" type="text/css" href="./script_files/16702.30736d4aa7b2b246dd6f.module.css" crossorigin="anonymous"><link rel="stylesheet" type="text/css" href="./script_files/71699.582f4940b1d8fea384b9.module.css" crossorigin="anonymous"><style data-styled="active" data-styled-version="5.3.11"></style><link rel="stylesheet" type="text/css" href="./script_files/6873.44b521786393825e5c12.module.css" crossorigin="anonymous"><link rel="stylesheet" type="text/css" href="./script_files/74667.0a095c2859374624b7e6.module.css" crossorigin="anonymous"><style id="ms-consent-banner-main-styles">.w8hcgFksdo30C8w-bygqu{color:#000}.ydkKdaztSS0AeHWIeIHsQ a{color:#0067B8}.erL690_8JwUW-R4bJRcfl{background-color:#EBEBEB;border:none;color:#000}.erL690_8JwUW-R4bJRcfl:enabled:hover{color:#000;background-color:#DBDBDB;box-shadow:0px 4px 10px rgba(0,0,0,0.25);border:none}.erL690_8JwUW-R4bJRcfl:enabled:focus{background-color:#DBDBDB;box-shadow:0px 4px 10px rgba(0,0,0,0.25);border:2px solid #000}.erL690_8JwUW-R4bJRcfl:disabled{opacity:1;color:rgba(0,0,0,0.2);background-color:rgba(0,0,0,0.2);border:none}._1zNQOqxpBFSokeCLGi_hGr{border:none;background-color:#0067B8;color:#fff}._1zNQOqxpBFSokeCLGi_hGr:enabled:hover{color:#fff;background-color:#0067B8;box-shadow:0px 4px 10px rgba(0,0,0,0.25);border:none}._1zNQOqxpBFSokeCLGi_hGr:enabled:focus{background-color:#0067B8;box-shadow:0px 4px 10px rgba(0,0,0,0.25);border:2px solid #000}._1zNQOqxpBFSokeCLGi_hGr:disabled{opacity:1;color:rgba(0,0,0,0.2);background-color:rgba(0,120,215,0.2);border:none}._23tra1HsiiP6cT-Cka-ycB{position:relative;display:flex;z-index:9999;width:100%;background-color:#F2F2F2;justify-content:space-between;text-align:left}div[dir="rtl"]._23tra1HsiiP6cT-Cka-ycB{text-align:right}._1Upc2NjY8AlDn177YoVj0y{margin:0;padding-left:5%;padding-top:8px;padding-bottom:8px}div[dir="rtl"] ._1Upc2NjY8AlDn177YoVj0y{margin:0;padding:8px 5% 8px 0;float:none}._23tra1HsiiP6cT-Cka-ycB svg{fill:none;max-width:none;max-height:none}._1V_hlU-7jdtPiooHMu89BB{display:table-cell;padding:12px;width:24px;height:24px;font-family:Segoe UI, SegoeUI, Arial, sans-serif;font-style:normal;font-weight:normal;font-size:24px;line-height:0}.f6QKJD7fhSbnJLarTL-W-{display:table-cell;vertical-align:middle;padding:0;font-family:Segoe UI, SegoeUI, Arial, sans-serif;font-style:normal;font-weight:normal;font-size:13px;line-height:16px}.f6QKJD7fhSbnJLarTL-W- a{text-decoration:underline}._2j0fmugLb1FgYz6KPuB91w{display:inline-block;margin-left:5%;margin-right:5%;min-width:40%;min-width:calc((150px + 3 * 4px) * 2 + 150px);min-width:-webkit-fit-content;min-width:-moz-fit-content;min-width:fit-content;align-self:center;position:relative}._1XuCi2WhiqeWRUVp3pnFG3{margin:4px;padding:5px;min-width:150px;min-height:36px;vertical-align:top;cursor:pointer;font-family:Segoe UI, SegoeUI, Arial, sans-serif;font-style:normal;font-weight:normal;font-size:15px;line-height:20px;text-align:center}._1XuCi2WhiqeWRUVp3pnFG3:focus{box-sizing:border-box}._1XuCi2WhiqeWRUVp3pnFG3:disabled{cursor:not-allowed}._2bvsb3ubApyZ0UGoQA9O9T{display:block;position:fixed;z-index:10000;top:0;left:0;width:100%;height:100%;background-color:rgba(255,255,255,0.6);overflow:auto;text-align:left}div[dir="rtl"]._2bvsb3ubApyZ0UGoQA9O9T{text-align:right}div[dir="rtl"] ._2bvsb3ubApyZ0UGoQA9O9T{left:auto;right:0}.AFsJE948muYyzCMktdzuk{position:relative;top:8%;margin-bottom:40px;margin-left:auto;margin-right:auto;box-sizing:border-box;width:640px;background-color:#fff;border:1px solid #0067B8}._3kWyBRbW_dgnMiEyx06Fu4{float:right;z-index:1;margin:2px;padding:12px;border:none;cursor:pointer;font-family:Segoe UI, SegoeUI, Arial, sans-serif;font-style:normal;font-weight:normal;font-size:13px;line-height:13px;display:flex;align-items:center;text-align:center;color:#666;background-color:#fff}div[dir="rtl"] ._3kWyBRbW_dgnMiEyx06Fu4{margin:2px;padding:12px;float:left}.uCYvKvHXrhjNgflv1VqdD{position:static;margin-top:36px;margin-left:36px;margin-right:36px}._17pX1m9O_W--iZbDt3Ta5r{margin-top:0;margin-bottom:12px;font-family:Segoe UI, SegoeUI, Arial, sans-serif;font-style:normal;font-weight:600;font-size:20px;line-height:24px;text-transform:none}._1kBkHQ1V1wu3kl-YcLgUr6{height:446px;overflow:auto}._20_nXDf6uFs9Q6wxRXG-I-{margin-top:0;font-family:Segoe UI, SegoeUI, Arial, sans-serif;font-style:normal;font-weight:normal;font-size:15px;line-height:20px}._20_nXDf6uFs9Q6wxRXG-I- a{text-decoration:underline}dl._2a0NH_GDQEQe5Ynfo7suVH{margin-top:36px;margin-bottom:0;padding:0;list-style:none;text-transform:none}dt._3j_LCPv7fyXv3A8FIXVwZ4{margin-top:20px;float:none;font-family:Segoe UI, SegoeUI, Arial, sans-serif;font-style:normal;font-weight:600;font-size:18px;line-height:24px;list-style:none}.k-vxTGFbdq1aOZB2HHpjh{margin:0;padding:0;border:none}._2Bucyy75c_ogoU1g-liB5R{margin:0;padding:0;border-bottom:none;font-family:Segoe UI, SegoeUI, Arial, sans-serif;font-style:normal;font-weight:600;font-size:18px;line-height:24px;text-transform:none}._63gwfzV8dclrsl2cfd90r{display:inline-block;margin-top:0;margin-bottom:13px;font-family:Segoe UI, SegoeUI, Arial, sans-serif;font-style:normal;font-weight:normal;font-size:15px;line-height:20px}._1l8wM_4mRYGz3Iu7l3BZR7{display:block}._2UE03QS02aZGkslegN_F-i{display:inline-block;position:relative;left:5px;margin-bottom:13px;margin-right:34px;padding:3px}div[dir="rtl"] ._2UE03QS02aZGkslegN_F-i{margin:0 0 13px 34px;padding:3px;float:none}div[dir="rtl"] ._2UE03QS02aZGkslegN_F-i{left:auto;right:5px}._23tra1HsiiP6cT-Cka-ycB *::before,._2bvsb3ubApyZ0UGoQA9O9T *::before,._23tra1HsiiP6cT-Cka-ycB *::after,._2bvsb3ubApyZ0UGoQA9O9T *::after{box-sizing:inherit}._1HSFn0HzGo6w4ADApV8-c4{outline:2px solid rgba(0,0,0,0.8)}input[type="radio"]._1dp8Vp5m3HwAqGx8qBmFV2{display:inline-block;position:relative;margin-top:0;margin-left:0;margin-right:0;height:0;width:0;border-radius:0;cursor:pointer;outline:none;box-sizing:border-box;-webkit-appearance:none;-moz-appearance:none;appearance:none}input[type="radio"]._1dp8Vp5m3HwAqGx8qBmFV2+label::before{display:block;position:absolute;top:5px;left:3px;height:19px;width:19px;content:"";border-radius:50%;border:1px solid #000;background-color:#fff}div[dir="rtl"] input[type="radio"]._1dp8Vp5m3HwAqGx8qBmFV2+label::before{left:auto;right:3px}input[type="radio"]._1dp8Vp5m3HwAqGx8qBmFV2:not(:disabled)+label:hover::before{border:1px solid #0067B8}input[type="radio"]._1dp8Vp5m3HwAqGx8qBmFV2:not(:disabled)+label:hover::after{display:block;position:absolute;top:10px;left:8px;height:9px;width:9px;content:"";border-radius:50%;background-color:rgba(0,0,0,0.8)}div[dir="rtl"] input[type="radio"]._1dp8Vp5m3HwAqGx8qBmFV2:not(:disabled)+label:hover::after{left:auto;right:8px}input[type="radio"]._1dp8Vp5m3HwAqGx8qBmFV2:not(:disabled)+label:focus::before{border:1px solid #0067B8}input[type="radio"]._1dp8Vp5m3HwAqGx8qBmFV2:not(:disabled)+label:focus::after{display:block;position:absolute;top:10px;left:8px;height:9px;width:9px;content:"";border-radius:50%;background-color:#000}div[dir="rtl"] input[type="radio"]._1dp8Vp5m3HwAqGx8qBmFV2:not(:disabled)+label:focus::after{left:auto;right:8px}input[type="radio"]._1dp8Vp5m3HwAqGx8qBmFV2:checked+label::after{display:block;position:absolute;top:10px;left:8px;height:9px;width:9px;content:"";border-radius:50%;background-color:#000}div[dir="rtl"] input[type="radio"]._1dp8Vp5m3HwAqGx8qBmFV2:checked+label::after{left:auto;right:8px}input[type="radio"]._1dp8Vp5m3HwAqGx8qBmFV2:disabled+label{cursor:not-allowed}input[type="radio"]._1dp8Vp5m3HwAqGx8qBmFV2:disabled+label::before{border:1px solid rgba(0,0,0,0.2);background-color:rgba(0,0,0,0.2)}._3RJzeL3l9Rl_lAQEm6VwdX{display:block;position:static;float:right;margin-top:0;margin-bottom:0;margin-left:19px;margin-right:0;padding-top:0;padding-bottom:0;padding-left:8px;padding-right:0;width:80%;width:calc(100% - 19px);font-family:Segoe UI, SegoeUI, Arial, sans-serif;font-style:normal;font-weight:normal;font-size:15px;line-height:20px;text-transform:none;cursor:pointer;box-sizing:border-box}div[dir="rtl"] ._3RJzeL3l9Rl_lAQEm6VwdX{margin:0 19px 0 0;padding:0 8px 0 0;float:left}.nohp3sIG12ZBhzcMnPala{margin-top:20px;margin-bottom:48px}._2uhaEsmeotZ3P-M0AXo2kF{padding:0;width:278px;height:36px;cursor:pointer;font-family:Segoe UI, SegoeUI, Arial, sans-serif;font-style:normal;font-weight:normal;font-size:15px;line-height:20px;text-align:center}._2uhaEsmeotZ3P-M0AXo2kF:focus{box-sizing:border-box}._2uhaEsmeotZ3P-M0AXo2kF:disabled{cursor:not-allowed}._3tOu1FJ59c_xz_PmI1lKV5{float:right;padding:0;width:278px;height:36px;cursor:pointer;font-family:Segoe UI, SegoeUI, Arial, sans-serif;font-style:normal;font-weight:normal;font-size:15px;line-height:20px;text-align:center}._3tOu1FJ59c_xz_PmI1lKV5:focus{box-sizing:border-box}._3tOu1FJ59c_xz_PmI1lKV5:disabled{cursor:not-allowed}div[dir="rtl"] ._3tOu1FJ59c_xz_PmI1lKV5{margin:0;padding:0;float:left}@media only screen and (max-width: 768px){._2j0fmugLb1FgYz6KPuB91w,._1Upc2NjY8AlDn177YoVj0y{padding-top:8px;padding-bottom:12px;padding-left:3.75%;padding-right:3.75%;margin:0;width:92.5%}._23tra1HsiiP6cT-Cka-ycB{display:block}._1XuCi2WhiqeWRUVp3pnFG3{margin-bottom:8px;margin-left:0;margin-right:0;width:100%}._2bvsb3ubApyZ0UGoQA9O9T{overflow:hidden}.AFsJE948muYyzCMktdzuk{top:1.8%;width:93.33%;height:96.4%;overflow:hidden}.uCYvKvHXrhjNgflv1VqdD{margin-top:24px;margin-left:24px;margin-right:24px;height:100%}._1kBkHQ1V1wu3kl-YcLgUr6{height:62%;height:calc(100% - 188px);min-height:50%}._2uhaEsmeotZ3P-M0AXo2kF{width:100%}._3tOu1FJ59c_xz_PmI1lKV5{margin-bottom:12px;margin-left:0;width:100%}div[dir="rtl"] ._3tOu1FJ59c_xz_PmI1lKV5{margin:0 0 12px 0;padding:0;float:none}}@media only screen and (max-width: 768px) and (orientation: landscape), only screen and (max-height: 260px), only screen and (max-width: 340px){.AFsJE948muYyzCMktdzuk{overflow:auto}}@media only screen and (max-height: 260px), only screen and (max-width: 340px){._1XuCi2WhiqeWRUVp3pnFG3{min-width:0}._3kWyBRbW_dgnMiEyx06Fu4{padding:3%}.uCYvKvHXrhjNgflv1VqdD{margin-top:3%;margin-left:3%;margin-right:3%}._17pX1m9O_W--iZbDt3Ta5r{margin-bottom:3%}._1kBkHQ1V1wu3kl-YcLgUr6{height:calc(79% - 64px)}.nohp3sIG12ZBhzcMnPala{margin-top:5%;margin-bottom:10%}._3tOu1FJ59c_xz_PmI1lKV5{margin-bottom:3%}div[dir="rtl"] ._3tOu1FJ59c_xz_PmI1lKV5{margin:0 0 3% 0;padding:0;float:none}}
</style><style type="text/css" id="ms-consent-banner-theme-styles">._23tra1HsiiP6cT-Cka-ycB {
            background-color: #24292f !important;
        }.w8hcgFksdo30C8w-bygqu {
            color: #ffffff !important;
        }.ydkKdaztSS0AeHWIeIHsQ a {
            color: #d8b9ff !important;
        }._2bvsb3ubApyZ0UGoQA9O9T {
            background-color: rgba(23, 23, 23, 0.8) !important;
        }.AFsJE948muYyzCMktdzuk {
            background-color: #24292f !important;
            border: 1px solid #d8b9ff !important;
        }._3kWyBRbW_dgnMiEyx06Fu4 {
            color: #d8b9ff !important;
            background-color: #24292f !important;
        }._1zNQOqxpBFSokeCLGi_hGr {
            border: 1px solid #ffffff !important;
            background-color: #ffffff !important;
            color: #1f2328 !important;
        }._1zNQOqxpBFSokeCLGi_hGr:enabled:hover {
            color: #1f2328 !important;
            background-color: #d8b9ff !important;
            box-shadow: none !important;
            border: 1px solid transparent !important;
        }._1zNQOqxpBFSokeCLGi_hGr:enabled:focus {
            background-color: #d8b9ff !important;
            box-shadow: none !important;
            border: 2px solid #ffffff !important;
        }._1zNQOqxpBFSokeCLGi_hGr:disabled {
            opacity: 0.5 !important;
            color: #1f2328 !important;
            background-color: #ffffff !important;
            border: 1px solid transparent !important;
        }.erL690_8JwUW-R4bJRcfl {
            border: 1px solid #eaeef2 !important;
            background-color: #32383f !important;
            color: #ffffff !important;
        }.erL690_8JwUW-R4bJRcfl:enabled:hover {
            color: #ffffff !important;
            background-color: #24292f !important;
            box-shadow: none !important;
            border: 1px solid #ffffff !important;
        }.erL690_8JwUW-R4bJRcfl:enabled:focus {
            background-color: #24292f !important;
            box-shadow: none !important;
            border: 2px solid #6e7781 !important;
        }.erL690_8JwUW-R4bJRcfl:disabled {
            opacity: 0.5 !important;
            color: #ffffff !important;
            background-color: #424a53 !important;
            border: 1px solid #6e7781 !important;
        }input[type="radio"]._1dp8Vp5m3HwAqGx8qBmFV2 + label::before {
            border: 1px solid #d8b9ff !important;
            background-color: #24292f !important;
        }._1HSFn0HzGo6w4ADApV8-c4 {
            outline: 2px solid #ffffff !important;
        }input[type="radio"]._1dp8Vp5m3HwAqGx8qBmFV2:checked + label::after {
            background-color: #d8b9ff !important;
        }input[type="radio"]._1dp8Vp5m3HwAqGx8qBmFV2 + label:hover::before {
            border: 1px solid #ffffff !important;
        }input[type="radio"]._1dp8Vp5m3HwAqGx8qBmFV2 + label:hover::after {
            background-color: #ffffff !important;
        }input[type="radio"]._1dp8Vp5m3HwAqGx8qBmFV2 + label:focus::before {
            border: 1px solid #ffffff !important;
        }input[type="radio"]._1dp8Vp5m3HwAqGx8qBmFV2 + label:focus::after {
            background-color: #d8b9ff !important;
        }input[type="radio"]._1dp8Vp5m3HwAqGx8qBmFV2:disabled + label::before {
            border: 1px solid rgba(227, 227, 227, 0.2) !important;
            background-color: rgba(227, 227, 227, 0.2) !important;
        }</style><link crossorigin="anonymous" media="all" rel="stylesheet" href="./script_files/react-code-view.ac30f17fe1d7554bba41.module.css"><script crossorigin="anonymous" type="application/javascript" src="./script_files/primer-react-207945999e8f.js.download" defer="defer"></script><script crossorigin="anonymous" type="application/javascript" src="./script_files/react-lib-760965ba27bb.js.download" defer="defer"></script><script crossorigin="anonymous" type="application/javascript" src="./script_files/react-core-0a82cb3c24a5.js.download" defer="defer"></script><script crossorigin="anonymous" type="application/javascript" src="./script_files/octicons-react-2694eb47ea3e.js.download" defer="defer"></script><script crossorigin="anonymous" type="application/javascript" src="./script_files/58267-d3b3e418eb9c.js.download" defer="defer"></script><script crossorigin="anonymous" type="application/javascript" src="./script_files/48775-3cc79d2cd30e.js.download" defer="defer"></script><script crossorigin="anonymous" type="application/javascript" src="./script_files/42892-9fe102b0683f.js.download" defer="defer"></script><script crossorigin="anonymous" type="application/javascript" src="./script_files/23832-db66abd83e08.js.download" defer="defer"></script><script crossorigin="anonymous" type="application/javascript" src="./script_files/99418-9d4961969e0d.js.download" defer="defer"></script><script crossorigin="anonymous" type="application/javascript" src="./script_files/33915-05ba9b3edc31.js.download" defer="defer"></script><script crossorigin="anonymous" type="application/javascript" src="./script_files/35563-a358c7ae8c78.js.download" defer="defer"></script><script crossorigin="anonymous" type="application/javascript" src="./script_files/51220-ec5733320b36.js.download" defer="defer"></script><script crossorigin="anonymous" type="application/javascript" src="./script_files/32219-7472a62a38a8.js.download" defer="defer"></script><script crossorigin="anonymous" type="application/javascript" src="./script_files/83597-a037b23eee45.js.download" defer="defer"></script><script crossorigin="anonymous" type="application/javascript" src="./script_files/25407-741982779ab2.js.download" defer="defer"></script><script crossorigin="anonymous" type="application/javascript" src="./script_files/81929-06b7f240be06.js.download" defer="defer"></script><script crossorigin="anonymous" type="application/javascript" src="./script_files/40771-d0511e8c8377.js.download" defer="defer"></script><script crossorigin="anonymous" type="application/javascript" src="./script_files/66990-26254330a98f.js.download" defer="defer"></script><script crossorigin="anonymous" type="application/javascript" src="./script_files/29665-aafd67585c49.js.download" defer="defer"></script><script crossorigin="anonymous" type="application/javascript" src="./script_files/19976-d9a685a90a0d.js.download" defer="defer"></script><script crossorigin="anonymous" type="application/javascript" src="./script_files/81725-f3fc5a932b86.js.download" defer="defer"></script><script crossorigin="anonymous" type="application/javascript" src="./script_files/3774-44ca4749f19f.js.download" defer="defer"></script><script crossorigin="anonymous" type="application/javascript" src="./script_files/1283-b8d1d71fcbc2.js.download" defer="defer"></script><script crossorigin="anonymous" type="application/javascript" src="./script_files/36584-9fae123f1e17.js.download" defer="defer"></script><script crossorigin="anonymous" type="application/javascript" src="./script_files/29806-314aa01fc0da.js.download" defer="defer"></script><script crossorigin="anonymous" type="application/javascript" src="./script_files/react-code-view-97fbbb4ca5e9.js.download" defer="defer"></script><link rel="dns-prefetch" href="https://github.githubassets.com/"><link rel="dns-prefetch" href="https://avatars.githubusercontent.com/"><link rel="dns-prefetch" href="https://github-cloud.s3.amazonaws.com/"><link rel="dns-prefetch" href="https://user-images.githubusercontent.com/"><link rel="preconnect" href="https://github.githubassets.com/" crossorigin=""><link rel="preconnect" href="https://avatars.githubusercontent.com/"><title>DAP/script.js at main · karl-sketch/DAP</title><meta name="route-pattern" content="/:user_id/:repository/blob/*name(/*path)" data-turbo-transient=""><meta name="route-controller" content="blob" data-turbo-transient=""><meta name="route-action" content="show" data-turbo-transient=""><meta name="fetch-nonce" content="v2:90e63ff4-0dd2-7dd4-23fd-98aad5d9e8c7"><meta name="current-catalog-service-hash" content="f3abb0cc802f3d7b95fc8762b94bdcb13bf39634c40c357301c4aa1d67a256fb"><meta name="request-id" content="DBA9:5B816:16C97EE:1A2D859:6916DD8F" data-turbo-transient="true"><meta name="html-safe-nonce" content="936032c145fdf2e52bc8786aad8a83e5ad4ae1e4b66ac767c7fb712246172ddf" data-turbo-transient="true"><meta name="visitor-payload" content="eyJyZWZlcnJlciI6Imh0dHBzOi8vZ2l0aHViLmNvbS9rYXJsLXNrZXRjaC9EQVAvYmxvYi9tYWluL3NjcmlwdC5qcyIsInJlcXVlc3RfaWQiOiJEQkE5OjVCODE2OjE2Qzk3RUU6MUEyRDg1OTo2OTE2REQ4RiIsInZpc2l0b3JfaWQiOiIyMDMzNDM1MTQ4MzE0NjYwMzM4IiwicmVnaW9uX2VkZ2UiOiJzb3V0aGVhc3Rhc2lhIiwicmVnaW9uX3JlbmRlciI6ImlhZCJ9" data-turbo-transient="true"><meta name="visitor-hmac" content="d48c1a5a09459332c24c2e6614b1cc5ad7faee4885d71375c4b365823e81a01c" data-turbo-transient="true"><meta name="hovercard-subject-tag" content="repository:1095346741" data-turbo-transient=""><meta name="github-keyboard-shortcuts" content="repository,source-code,file-tree,copilot" data-turbo-transient="true"><meta name="selected-link" value="repo_source" data-turbo-transient=""><link rel="assets" href="https://github.githubassets.com/"><meta name="google-site-verification" content="Apib7-x98H0j5cPqHWwSMm6dNU4GmODRoqxLiDzdx9I"><meta name="octolytics-url" content="https://collector.github.com/github/collect"><meta name="octolytics-actor-id" content="243934813"><meta name="octolytics-actor-login" content="lizamiebenzal79-gif"><meta name="octolytics-actor-hash" content="f35e469c15fd252d5297df88c6911888c222bf66ef3d10b8924ea219aa329414"><meta name="analytics-location" content="/&lt;user-name&gt;/&lt;repo-name&gt;/blob/show" data-turbo-transient="true"><meta name="user-login" content="lizamiebenzal79-gif"><link rel="sudo-modal" href="https://github.com/sessions/sudo_modal"><meta name="turbo-cache-control" content="no-preview" data-turbo-transient=""><meta name="turbo-cache-control" content="no-cache" data-turbo-transient=""><meta data-hydrostats="publish"><meta name="go-import" content="github.com/karl-sketch/DAP git https://github.com/karl-sketch/DAP.git"><meta name="octolytics-dimension-user_id" content="199311458"><meta name="octolytics-dimension-user_login" content="karl-sketch"><meta name="octolytics-dimension-repository_id" content="1095346741"><meta name="octolytics-dimension-repository_nwo" content="karl-sketch/DAP"><meta name="octolytics-dimension-repository_public" content="true"><meta name="octolytics-dimension-repository_is_fork" content="false"><meta name="octolytics-dimension-repository_network_root_id" content="1095346741"><meta name="octolytics-dimension-repository_network_root_nwo" content="karl-sketch/DAP"><meta name="turbo-body-classes" content="logged-in env-production page-responsive"><meta name="browser-stats-url" content="https://api.github.com/_private/browser/stats"><meta name="browser-errors-url" content="https://api.github.com/_private/browser/errors"><meta name="release" content="1c43849b24575c8780030fdd1c3a2b8696b1a079"><meta name="ui-target" content="full"><link rel="mask-icon" href="https://github.githubassets.com/assets/pinned-octocat-093da3e6fa40.svg" color="#000000"><link rel="alternate icon" class="js-site-favicon" type="image/png" href="https://github.githubassets.com/favicons/favicon.png"><link rel="icon" class="js-site-favicon" type="image/svg+xml" href="https://github.githubassets.com/favicons/favicon.svg" data-base-href="https://github.githubassets.com/favicons/favicon"><meta name="theme-color" content="#1e2327"><meta name="color-scheme" content="light dark"><link rel="manifest" href="https://github.com/manifest.json" crossorigin="use-credentials"><style type="text/css" id="ms-consent-banner-theme-styles"></style></head>

  <body class="logged-in env-production page-responsive" style="overflow-wrap: break-word; --dialog-scrollgutter: 15px; --prc-dialog-scrollgutter: 15px;">
    <div data-turbo-body="" class="logged-in env-production page-responsive" style="word-wrap: break-word;">
        <div id="__primerPortalRoot__" role="region" style="z-index: 1000; position: absolute; width: 100%;" data-turbo-permanent=""></div>
      



    <div class="position-relative header-wrapper js-header-wrapper ">
      <a href="https://github.com/karl-sketch/DAP/blob/main/script.js#start-of-content" data-skip-target-assigned="false" class="p-3 color-bg-accent-emphasis color-fg-on-emphasis show-on-focus js-skip-to-content">Skip to content</a>

      <span data-view-component="true" class="progress-pjax-loader Progress position-fixed width-full">
    <span style="width: 0%;" data-view-component="true" class="Progress-item progress-pjax-loader-bar left-0 top-0 color-bg-accent-emphasis"></span>
</span>      
      
      <link crossorigin="anonymous" media="all" rel="stylesheet" href="./script_files/primer-react.2ed7297523f7a189873b.module.css">
<link crossorigin="anonymous" media="all" rel="stylesheet" href="./script_files/keyboard-shortcuts-dialog.29aaeaafa90f007c6f61.module.css">

<react-partial partial-name="keyboard-shortcuts-dialog" data-ssr="false" data-attempted-ssr="false" data-react-profiling="false" data-catalyst="" class="loaded">
  
  <script type="application/json" data-target="react-partial.embeddedData">{"props":{"docsUrl":"https://docs.github.com/get-started/accessibility/keyboard-shortcuts"}}</script>
  <div data-target="react-partial.reactRoot"><div class="d-none"></div><script type="application/json" id="__PRIMER_DATA_:r1f:__">{"resolvedServerColorMode":"day"}</script></div>
</react-partial>





      

          

                  <header class="AppHeader" role="banner">
      <h2 class="sr-only">Navigation Menu</h2>


        

        <div class="AppHeader-globalBar pb-2  js-global-bar">
          <div class="AppHeader-globalBar-start responsive-context-region">
            <div class="">
                      <react-partial-anchor data-catalyst="">
        <button data-target="react-partial-anchor.anchor" aria-label="Open global navigation menu" show_tooltip="false" type="button" data-view-component="true" class="AppHeader-button Button--secondary Button--medium Button p-0 color-fg-muted" aria-expanded="false" aria-haspopup="true">  <span class="Button-content">
    <span class="Button-label"><svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-three-bars">
    <path d="M1 2.75A.75.75 0 0 1 1.75 2h12.5a.75.75 0 0 1 0 1.5H1.75A.75.75 0 0 1 1 2.75Zm0 5A.75.75 0 0 1 1.75 7h12.5a.75.75 0 0 1 0 1.5H1.75A.75.75 0 0 1 1 7.75ZM1.75 12h12.5a.75.75 0 0 1 0 1.5H1.75a.75.75 0 0 1 0-1.5Z"></path>
</svg></span>
  </span>
</button>
        
      
          <link crossorigin="anonymous" media="all" rel="stylesheet" href="./script_files/primer-react.2ed7297523f7a189873b.module.css">
<link crossorigin="anonymous" media="all" rel="stylesheet" href="./script_files/90759.a6b6b0e7cc0a5e5c6f13.module.css">

<react-partial partial-name="global-nav-menu" data-ssr="false" data-attempted-ssr="false" data-react-profiling="false" data-catalyst="" class="loaded">
  
  <script type="application/json" data-target="react-partial.embeddedData">{"props":{"home":{"href":"/dashboard","hotkey":"g d"},"feed":{"show":false,"href":"/feed"},"issues":{"href":"/issues","hotkey":"g i"},"pulls":{"href":"/pulls","hotkey":"g p"},"contributedRepos":{"show":false,"href":null,"hotkey":null},"projects":{"href":"/projects"},"discussions":{"show":true,"href":"/discussions"},"codespaces":{"show":true,"href":"https://github.com/codespaces"},"copilot":{"show":true,"href":"/copilot"},"spark":{"show":false,"href":null},"marketplace":{"show":true,"href":"/marketplace"},"mcp":{"show":true,"href":"https://github.com/mcp"},"explore":{"show":true,"href":"/explore"},"richContent":{"show":true,"contentUrl":"/_side-panels/global.json","repositoriesSearchUrl":"/_side-panel-items/global/repositories.json","teamsSearchUrl":"/_side-panel-items/global/teams.json"}}}</script>
  <div data-target="react-partial.reactRoot"><div class="d-none"><li data-has-description="false" class="prc-ActionList-ActionListItem-uq6I7"><a class="prc-ActionList-ActionListContent-sg9-x prc-Link-Link-85e08" tabindex="0" aria-labelledby=":r3u:--label  " id=":r3u:" data-size="medium" href="https://github.com/dashboard" data-testid="side-nav-menu-item-HOME" style="--subitem-depth: 0;"><span class="prc-ActionList-Spacer-dydlX"></span><span class="prc-ActionList-LeadingVisual-dxXxW prc-ActionList-VisualWrap-rfjV-"><svg aria-hidden="true" focusable="false" class="octicon octicon-home" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align: text-bottom;"><path d="M6.906.664a1.749 1.749 0 0 1 2.187 0l5.25 4.2c.415.332.657.835.657 1.367v7.019A1.75 1.75 0 0 1 13.25 15h-3.5a.75.75 0 0 1-.75-.75V9H7v5.25a.75.75 0 0 1-.75.75h-3.5A1.75 1.75 0 0 1 1 13.25V6.23c0-.531.242-1.034.657-1.366l5.25-4.2Zm1.25 1.171a.25.25 0 0 0-.312 0l-5.25 4.2a.25.25 0 0 0-.094.196v7.019c0 .138.112.25.25.25H5.5V8.25a.75.75 0 0 1 .75-.75h3.5a.75.75 0 0 1 .75.75v5.25h2.75a.25.25 0 0 0 .25-.25V6.23a.25.25 0 0 0-.094-.195Z"></path></svg></span><span class="prc-ActionList-ActionListSubContent-lP9xj" data-component="ActionList.Item--DividerContainer"><span id=":r3u:--label" class="prc-ActionList-ItemLabel-TmBhn">Home</span></span></a></li><li data-has-description="false" class="prc-ActionList-ActionListItem-uq6I7"><a class="prc-ActionList-ActionListContent-sg9-x prc-Link-Link-85e08" tabindex="0" aria-labelledby=":r3v:--label  " id=":r3v:" data-size="medium" href="https://github.com/issues" data-testid="side-nav-menu-item-ISSUES" style="--subitem-depth: 0;"><span class="prc-ActionList-Spacer-dydlX"></span><span class="prc-ActionList-LeadingVisual-dxXxW prc-ActionList-VisualWrap-rfjV-"><svg aria-hidden="true" focusable="false" class="octicon octicon-issue-opened" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align: text-bottom;"><path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"></path><path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Z"></path></svg></span><span class="prc-ActionList-ActionListSubContent-lP9xj" data-component="ActionList.Item--DividerContainer"><span id=":r3v:--label" class="prc-ActionList-ItemLabel-TmBhn">Issues</span></span></a></li><li data-has-description="false" class="prc-ActionList-ActionListItem-uq6I7"><a class="prc-ActionList-ActionListContent-sg9-x prc-Link-Link-85e08" tabindex="0" aria-labelledby=":r40:--label  " id=":r40:" data-size="medium" href="https://github.com/pulls" data-testid="side-nav-menu-item-PULL_REQUESTS" style="--subitem-depth: 0;"><span class="prc-ActionList-Spacer-dydlX"></span><span class="prc-ActionList-LeadingVisual-dxXxW prc-ActionList-VisualWrap-rfjV-"><svg aria-hidden="true" focusable="false" class="octicon octicon-git-pull-request" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align: text-bottom;"><path d="M1.5 3.25a2.25 2.25 0 1 1 3 2.122v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.25 2.25 0 0 1 1.5 3.25Zm5.677-.177L9.573.677A.25.25 0 0 1 10 .854V2.5h1A2.5 2.5 0 0 1 13.5 5v5.628a2.251 2.251 0 1 1-1.5 0V5a1 1 0 0 0-1-1h-1v1.646a.25.25 0 0 1-.427.177L7.177 3.427a.25.25 0 0 1 0-.354ZM3.75 2.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm0 9.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm8.25.75a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Z"></path></svg></span><span class="prc-ActionList-ActionListSubContent-lP9xj" data-component="ActionList.Item--DividerContainer"><span id=":r40:--label" class="prc-ActionList-ItemLabel-TmBhn">Pull requests</span></span></a></li></div><script type="application/json" id="__PRIMER_DATA_:r21:__">{"resolvedServerColorMode":"day"}</script></div>
</react-partial>


        </react-partial-anchor>

            </div>

            <a class="AppHeader-logo ml-1 " href="https://github.com/" data-hotkey="g d" aria-label="Homepage " data-turbo="false" data-analytics-event="{&quot;category&quot;:&quot;Header&quot;,&quot;action&quot;:&quot;go to dashboard&quot;,&quot;label&quot;:&quot;icon:logo&quot;}">
              <svg height="32" aria-hidden="true" viewBox="0 0 24 24" version="1.1" width="32" data-view-component="true" class="octicon octicon-mark-github v-align-middle">
    <path d="M12 1C5.923 1 1 5.923 1 12c0 4.867 3.149 8.979 7.521 10.436.55.096.756-.233.756-.522 0-.262-.013-1.128-.013-2.049-2.764.509-3.479-.674-3.699-1.292-.124-.317-.66-1.293-1.127-1.554-.385-.207-.936-.715-.014-.729.866-.014 1.485.797 1.691 1.128.99 1.663 2.571 1.196 3.204.907.096-.715.385-1.196.701-1.471-2.448-.275-5.005-1.224-5.005-5.432 0-1.196.426-2.186 1.128-2.956-.111-.275-.496-1.402.11-2.915 0 0 .921-.288 3.024 1.128a10.193 10.193 0 0 1 2.75-.371c.936 0 1.871.123 2.75.371 2.104-1.43 3.025-1.128 3.025-1.128.605 1.513.221 2.64.111 2.915.701.77 1.127 1.747 1.127 2.956 0 4.222-2.571 5.157-5.019 5.432.399.344.743 1.004.743 2.035 0 1.471-.014 2.654-.014 3.025 0 .289.206.632.756.522C19.851 20.979 23 16.854 23 12c0-6.077-4.922-11-11-11Z"></path>
</svg>
            </a>

              <context-region-controller class="AppHeader-context responsive-context-region" data-max-items="5" data-catalyst="">
  <div class="AppHeader-context-full">
    <nav role="navigation" aria-label="GitHub Breadcrumb">
      
<context-region data-target="context-region-controller.contextRegion" role="list" data-action="context-region-changed:context-region-controller#crumbsChanged" data-catalyst="">
    <context-region-crumb data-crumb-id="contextregion-usercrumb-karl-sketch" data-targets="context-region.crumbs" data-label="karl-sketch" data-href="/karl-sketch" data-pre-rendered="" role="listitem" data-catalyst="">
      <a data-target="context-region-crumb.linkElement" data-analytics-event="{&quot;category&quot;:&quot;SiteHeaderComponent&quot;,&quot;action&quot;:&quot;context_region_crumb&quot;,&quot;label&quot;:&quot;karl-sketch&quot;,&quot;screen_size&quot;:&quot;full&quot;}" data-hovercard-type="user" data-hovercard-url="/users/karl-sketch/hovercard" data-octo-click="hovercard-link-click" data-octo-dimensions="link_type:self" href="https://github.com/karl-sketch" id="contextregion-usercrumb-karl-sketch-link" data-view-component="true" class="AppHeader-context-item" aria-keyshortcuts="Alt+ArrowUp">
        <span data-target="context-region-crumb.labelElement" class="AppHeader-context-item-label ">karl-sketch</span>

</a><tool-tip data-target="context-region-crumb.tooltip" for="contextregion-usercrumb-karl-sketch-link" popover="manual" class="sr-only" position="absolute" data-type="label" data-direction="s" hidden="" role="tooltip" style="--tool-tip-position-top: 45.984375px; --tool-tip-position-left: 139.6484375px;"><template shadowrootmode="open"><style>
      :host {
        --tooltip-top: var(--tool-tip-position-top, 0);
        --tooltip-left: var(--tool-tip-position-left, 0);
        padding: var(--overlay-paddingBlock-condensed) var(--overlay-padding-condensed) !important;
        font: var(--text-body-shorthand-small);
        color: var(--tooltip-fgColor, var(--fgColor-onEmphasis)) !important;
        text-align: center;
        text-decoration: none;
        text-shadow: none;
        text-transform: none;
        letter-spacing: normal;
        word-wrap: break-word;
        white-space: pre;
        background: var(--tooltip-bgColor, var(--bgColor-emphasis)) !important;
        border-radius: var(--borderRadius-medium);
        border: 0 !important;
        opacity: 0;
        max-width: var(--overlay-width-small);
        word-wrap: break-word;
        white-space: normal;
        width: max-content !important;
        inset: var(--tooltip-top) auto auto var(--tooltip-left) !important;
        overflow: visible !important;
        text-wrap: balance;
      }

      :host(:is(.tooltip-n, .tooltip-nw, .tooltip-ne)) {
        --tooltip-top: calc(var(--tool-tip-position-top, 0) - var(--overlay-offset, 0.25rem));
        --tooltip-left: var(--tool-tip-position-left);
      }

      :host(:is(.tooltip-s, .tooltip-sw, .tooltip-se)) {
        --tooltip-top: calc(var(--tool-tip-position-top, 0) + var(--overlay-offset, 0.25rem));
        --tooltip-left: var(--tool-tip-position-left);
      }

      :host(.tooltip-w) {
        --tooltip-top: var(--tool-tip-position-top);
        --tooltip-left: calc(var(--tool-tip-position-left, 0) - var(--overlay-offset, 0.25rem));
      }

      :host(.tooltip-e) {
        --tooltip-top: var(--tool-tip-position-top);
        --tooltip-left: calc(var(--tool-tip-position-left, 0) + var(--overlay-offset, 0.25rem));
      }

      :host:after{
        position: absolute;
        display: block;
        right: 0;
        left: 0;
        height: var(--overlay-offset, 0.25rem);
        content: "";
      }

      :host(.tooltip-s):after,
      :host(.tooltip-se):after,
      :host(.tooltip-sw):after {
        bottom: 100%
      }

      :host(.tooltip-n):after,
      :host(.tooltip-ne):after,
      :host(.tooltip-nw):after {
        top: 100%;
      }

      @keyframes tooltip-appear {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }

      :host(:popover-open),
      :host(:popover-open):before {
        animation-name: tooltip-appear;
        animation-duration: .1s;
        animation-fill-mode: forwards;
        animation-timing-function: ease-in;
      }

      :host(.\:popover-open) {
        animation-name: tooltip-appear;
        animation-duration: .1s;
        animation-fill-mode: forwards;
        animation-timing-function: ease-in;
      }

      @media (forced-colors: active) {
        :host {
          outline: solid 1px transparent;
        }

        :host:before {
          display: none;
        }
      }
    </style><slot></slot></template>
          karl-sketch
        </tool-tip>
      <context-region-divider data-target="context-region-crumb.dividerElement" data-pre-rendered="" data-catalyst="">
  <span class="AppHeader-context-item-separator">
    <span class="sr-only">/</span>
    <svg width="16" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M10.956 1.27994L6.06418 14.7201L5 14.7201L9.89181 1.27994L10.956 1.27994Z" fill="currentcolor"></path>
    </svg>
  </span>
</context-region-divider>

    
        
      </context-region-crumb>

      <li data-target="context-region-controller.overflowMenuContainer context-region.overflowMenuContainer" role="listitem" hidden="">
        <action-menu data-target="context-region-controller.overflowActionMenu" data-select-variant="none" data-view-component="true" data-catalyst="" data-ready="true">
  <focus-group direction="vertical" mnemonics="" retain="">
    <button id="action-menu-074b3961-d614-42eb-9ab4-1db395eeb8f9-button" popovertarget="action-menu-074b3961-d614-42eb-9ab4-1db395eeb8f9-overlay" aria-controls="action-menu-074b3961-d614-42eb-9ab4-1db395eeb8f9-list" aria-haspopup="true" aria-labelledby="tooltip-f9ee9f26-5e2a-48c1-8a87-afb341625f15" type="button" data-view-component="true" class="Button Button--iconOnly Button--secondary Button--medium">  <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-kebab-horizontal Button-visual">
    <path d="M8 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM1.5 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm13 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"></path>
</svg>
</button><tool-tip id="tooltip-f9ee9f26-5e2a-48c1-8a87-afb341625f15" for="action-menu-074b3961-d614-42eb-9ab4-1db395eeb8f9-button" popover="manual" data-direction="s" data-type="label" data-view-component="true" class="sr-only position-absolute" aria-hidden="true" role="tooltip"><template shadowrootmode="open"><style>
      :host {
        --tooltip-top: var(--tool-tip-position-top, 0);
        --tooltip-left: var(--tool-tip-position-left, 0);
        padding: var(--overlay-paddingBlock-condensed) var(--overlay-padding-condensed) !important;
        font: var(--text-body-shorthand-small);
        color: var(--tooltip-fgColor, var(--fgColor-onEmphasis)) !important;
        text-align: center;
        text-decoration: none;
        text-shadow: none;
        text-transform: none;
        letter-spacing: normal;
        word-wrap: break-word;
        white-space: pre;
        background: var(--tooltip-bgColor, var(--bgColor-emphasis)) !important;
        border-radius: var(--borderRadius-medium);
        border: 0 !important;
        opacity: 0;
        max-width: var(--overlay-width-small);
        word-wrap: break-word;
        white-space: normal;
        width: max-content !important;
        inset: var(--tooltip-top) auto auto var(--tooltip-left) !important;
        overflow: visible !important;
        text-wrap: balance;
      }

      :host(:is(.tooltip-n, .tooltip-nw, .tooltip-ne)) {
        --tooltip-top: calc(var(--tool-tip-position-top, 0) - var(--overlay-offset, 0.25rem));
        --tooltip-left: var(--tool-tip-position-left);
      }

      :host(:is(.tooltip-s, .tooltip-sw, .tooltip-se)) {
        --tooltip-top: calc(var(--tool-tip-position-top, 0) + var(--overlay-offset, 0.25rem));
        --tooltip-left: var(--tool-tip-position-left);
      }

      :host(.tooltip-w) {
        --tooltip-top: var(--tool-tip-position-top);
        --tooltip-left: calc(var(--tool-tip-position-left, 0) - var(--overlay-offset, 0.25rem));
      }

      :host(.tooltip-e) {
        --tooltip-top: var(--tool-tip-position-top);
        --tooltip-left: calc(var(--tool-tip-position-left, 0) + var(--overlay-offset, 0.25rem));
      }

      :host:after{
        position: absolute;
        display: block;
        right: 0;
        left: 0;
        height: var(--overlay-offset, 0.25rem);
        content: "";
      }

      :host(.tooltip-s):after,
      :host(.tooltip-se):after,
      :host(.tooltip-sw):after {
        bottom: 100%
      }

      :host(.tooltip-n):after,
      :host(.tooltip-ne):after,
      :host(.tooltip-nw):after {
        top: 100%;
      }

      @keyframes tooltip-appear {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }

      :host(:popover-open),
      :host(:popover-open):before {
        animation-name: tooltip-appear;
        animation-duration: .1s;
        animation-fill-mode: forwards;
        animation-timing-function: ease-in;
      }

      :host(.\:popover-open) {
        animation-name: tooltip-appear;
        animation-duration: .1s;
        animation-fill-mode: forwards;
        animation-timing-function: ease-in;
      }

      @media (forced-colors: active) {
        :host {
          outline: solid 1px transparent;
        }

        :host:before {
          display: none;
        }
      }
    </style><slot></slot></template>Show more breadcrumb items</tool-tip>


<anchored-position data-target="action-menu.overlay" id="action-menu-074b3961-d614-42eb-9ab4-1db395eeb8f9-overlay" anchor="action-menu-074b3961-d614-42eb-9ab4-1db395eeb8f9-button" align="start" side="outside-bottom" anchor-offset="normal" popover="auto" data-view-component="true" style="inset: 4px auto auto 0px;">
  <div data-view-component="true" class="Overlay Overlay--size-auto">
    
      <div data-view-component="true" class="Overlay-body Overlay-body--paddingNone">          <action-list data-catalyst="">
  <div data-view-component="true">
    <ul aria-labelledby="action-menu-074b3961-d614-42eb-9ab4-1db395eeb8f9-button" id="action-menu-074b3961-d614-42eb-9ab4-1db395eeb8f9-list" role="menu" data-view-component="true" class="ActionListWrap--inset ActionListWrap">
        <li hidden="true" data-crumb-id="contextregion-usercrumb-karl-sketch" data-targets="context-region.overflowCrumbs action-list.items" data-analytics-event="{&quot;category&quot;:&quot;SiteHeaderComponent&quot;,&quot;action&quot;:&quot;context_region_overflow_menu_crumb&quot;,&quot;label&quot;:&quot;global-navigation&quot;}" role="none" data-view-component="true" class="ActionListItem">
    
    
    <a tabindex="-1" id="item-c772f51a-e2c7-4daf-b6c5-39a7084767ef" href="https://github.com/karl-sketch" role="menuitem" data-view-component="true" class="ActionListContent">
      
        <span data-view-component="true" class="ActionListItem-label">
          karl-sketch
</span>      
</a>
  
</li>
        <li hidden="true" data-crumb-id="contextregion-repositorycrumb-dap" data-targets="context-region.overflowCrumbs action-list.items" data-analytics-event="{&quot;category&quot;:&quot;SiteHeaderComponent&quot;,&quot;action&quot;:&quot;context_region_overflow_menu_crumb&quot;,&quot;label&quot;:&quot;global-navigation&quot;}" role="none" data-view-component="true" class="ActionListItem">
    
    
    <a tabindex="-1" id="item-3585cddb-b296-4bbf-8f46-2f967ddc2b96" href="https://github.com/karl-sketch/DAP" role="menuitem" data-view-component="true" class="ActionListContent">
      
        <span data-view-component="true" class="ActionListItem-label">
          DAP
</span>      
</a>
  
</li>
</ul>    
</div></action-list>


</div>
      
</div></anchored-position>  </focus-group>
</action-menu>
  <context-region-divider data-target="context-region-crumb.dividerElement" data-pre-rendered="" data-catalyst="">
  <span class="AppHeader-context-item-separator">
    <span class="sr-only">/</span>
    <svg width="16" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M10.956 1.27994L6.06418 14.7201L5 14.7201L9.89181 1.27994L10.956 1.27994Z" fill="currentcolor"></path>
    </svg>
  </span>
</context-region-divider>


      </li>
    <context-region-crumb data-crumb-id="contextregion-repositorycrumb-dap" data-targets="context-region.crumbs" data-label="DAP" data-href="/karl-sketch/DAP" data-pre-rendered="" role="listitem" data-catalyst="">
      <a data-target="context-region-crumb.linkElement" data-analytics-event="{&quot;category&quot;:&quot;SiteHeaderComponent&quot;,&quot;action&quot;:&quot;context_region_crumb&quot;,&quot;label&quot;:&quot;DAP&quot;,&quot;screen_size&quot;:&quot;full&quot;}" href="https://github.com/karl-sketch/DAP" id="contextregion-repositorycrumb-dap-link" data-view-component="true" class="AppHeader-context-item">
        <span data-target="context-region-crumb.labelElement" class="AppHeader-context-item-label ">DAP</span>

</a><tool-tip data-target="context-region-crumb.tooltip" for="contextregion-repositorycrumb-dap-link" popover="manual" class="sr-only" position="absolute" data-type="label" data-direction="s" hidden="true" role="tooltip" style="--tool-tip-position-top: 45.984375px; --tool-tip-position-left: 215px;"><template shadowrootmode="open"><style>
      :host {
        --tooltip-top: var(--tool-tip-position-top, 0);
        --tooltip-left: var(--tool-tip-position-left, 0);
        padding: var(--overlay-paddingBlock-condensed) var(--overlay-padding-condensed) !important;
        font: var(--text-body-shorthand-small);
        color: var(--tooltip-fgColor, var(--fgColor-onEmphasis)) !important;
        text-align: center;
        text-decoration: none;
        text-shadow: none;
        text-transform: none;
        letter-spacing: normal;
        word-wrap: break-word;
        white-space: pre;
        background: var(--tooltip-bgColor, var(--bgColor-emphasis)) !important;
        border-radius: var(--borderRadius-medium);
        border: 0 !important;
        opacity: 0;
        max-width: var(--overlay-width-small);
        word-wrap: break-word;
        white-space: normal;
        width: max-content !important;
        inset: var(--tooltip-top) auto auto var(--tooltip-left) !important;
        overflow: visible !important;
        text-wrap: balance;
      }

      :host(:is(.tooltip-n, .tooltip-nw, .tooltip-ne)) {
        --tooltip-top: calc(var(--tool-tip-position-top, 0) - var(--overlay-offset, 0.25rem));
        --tooltip-left: var(--tool-tip-position-left);
      }

      :host(:is(.tooltip-s, .tooltip-sw, .tooltip-se)) {
        --tooltip-top: calc(var(--tool-tip-position-top, 0) + var(--overlay-offset, 0.25rem));
        --tooltip-left: var(--tool-tip-position-left);
      }

      :host(.tooltip-w) {
        --tooltip-top: var(--tool-tip-position-top);
        --tooltip-left: calc(var(--tool-tip-position-left, 0) - var(--overlay-offset, 0.25rem));
      }

      :host(.tooltip-e) {
        --tooltip-top: var(--tool-tip-position-top);
        --tooltip-left: calc(var(--tool-tip-position-left, 0) + var(--overlay-offset, 0.25rem));
      }

      :host:after{
        position: absolute;
        display: block;
        right: 0;
        left: 0;
        height: var(--overlay-offset, 0.25rem);
        content: "";
      }

      :host(.tooltip-s):after,
      :host(.tooltip-se):after,
      :host(.tooltip-sw):after {
        bottom: 100%
      }

      :host(.tooltip-n):after,
      :host(.tooltip-ne):after,
      :host(.tooltip-nw):after {
        top: 100%;
      }

      @keyframes tooltip-appear {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }

      :host(:popover-open),
      :host(:popover-open):before {
        animation-name: tooltip-appear;
        animation-duration: .1s;
        animation-fill-mode: forwards;
        animation-timing-function: ease-in;
      }

      :host(.\:popover-open) {
        animation-name: tooltip-appear;
        animation-duration: .1s;
        animation-fill-mode: forwards;
        animation-timing-function: ease-in;
      }

      @media (forced-colors: active) {
        :host {
          outline: solid 1px transparent;
        }

        :host:before {
          display: none;
        }
      }
    </style><slot></slot></template>
          DAP
        </tool-tip>
      <context-region-divider data-target="context-region-crumb.dividerElement" data-pre-rendered="" data-catalyst="">
  <span class="AppHeader-context-item-separator">
    <span class="sr-only">/</span>
    <svg width="16" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M10.956 1.27994L6.06418 14.7201L5 14.7201L9.89181 1.27994L10.956 1.27994Z" fill="currentcolor"></path>
    </svg>
  </span>
</context-region-divider>

    
        
      </context-region-crumb>

</context-region>

    </nav>
  </div>
</context-region-controller>

          </div>
          <div class="AppHeader-globalBar-end">
              <div class="AppHeader-search">
                  


<qbsearch-input class="search-input" data-scope="repo:karl-sketch/DAP" data-custom-scopes-path="/search/custom_scopes" data-delete-custom-scopes-csrf="zkfgRSyLd02iCe_A4sjxg_qqcdW4z5AgxOqZCEw62Q5z1-fnISJr0Eho2_khwJSjxeOLpQxXISECE_mqDHAkIA" data-max-custom-scopes="10" data-header-redesign-enabled="true" data-initial-value="" data-blackbird-suggestions-path="/search/suggestions" data-jump-to-suggestions-path="/_graphql/GetSuggestedNavigationDestinations" data-current-repository="karl-sketch/DAP" data-current-org="" data-current-owner="karl-sketch" data-logged-in="true" data-copilot-chat-enabled="false" data-nl-search-enabled="false" data-catalyst="">
  <div class="search-input-container search-with-dialog position-relative d-flex flex-row flex-items-center height-auto color-bg-transparent border-0 color-fg-subtle mx-0" data-action="click:qbsearch-input#searchInputContainerClicked">
        
              <button type="button" data-action="click:qbsearch-input#handleExpand" class="AppHeader-button AppHeader-search-whenNarrow" aria-label="Search or jump to…" aria-expanded="false" aria-haspopup="dialog">
              <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-search">
    <path d="M10.68 11.74a6 6 0 0 1-7.922-8.982 6 6 0 0 1 8.982 7.922l3.04 3.04a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215ZM11.5 7a4.499 4.499 0 1 0-8.997 0A4.499 4.499 0 0 0 11.5 7Z"></path>
</svg>
            </button>


<div class="AppHeader-search-whenRegular">
  <div class="AppHeader-search-wrap AppHeader-search-wrap--hasTrailing">
    <div class="AppHeader-search-control AppHeader-search-control-overflow">
      <label for="AppHeader-searchInput" aria-label="Search or jump to…" class="AppHeader-search-visual--leading">
        <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-search">
    <path d="M10.68 11.74a6 6 0 0 1-7.922-8.982 6 6 0 0 1 8.982 7.922l3.04 3.04a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215ZM11.5 7a4.499 4.499 0 1 0-8.997 0A4.499 4.499 0 0 0 11.5 7Z"></path>
</svg>
      </label>

                  <button type="button" data-target="qbsearch-input.inputButton" data-action="click:qbsearch-input#handleExpand" class="AppHeader-searchButton form-control text-left color-fg-subtle no-wrap placeholder" data-hotkey="s,/" data-analytics-event="{&quot;location&quot;:&quot;navbar&quot;,&quot;action&quot;:&quot;searchbar&quot;,&quot;context&quot;:&quot;global&quot;,&quot;tag&quot;:&quot;input&quot;,&quot;label&quot;:&quot;searchbar_input_global_navbar&quot;}" aria-describedby="search-error-message-flash">
              <div class="overflow-hidden">
                <span id="qb-input-query" data-target="qbsearch-input.inputButtonText">
                    Type <kbd class="AppHeader-search-kbd">/</kbd> to search
                </span>
              </div>
            </button>

    </div>


  </div>
</div>

    <input type="hidden" name="type" class="js-site-search-type-field">

    
<div class="Overlay--hidden " data-modal-dialog-overlay="">
  <modal-dialog data-action="close:qbsearch-input#handleClose cancel:qbsearch-input#handleClose" data-target="qbsearch-input.searchSuggestionsDialog" role="dialog" id="search-suggestions-dialog" aria-modal="true" aria-labelledby="search-suggestions-dialog-header" data-view-component="true" class="Overlay Overlay--width-medium Overlay--height-auto">
      <h1 id="search-suggestions-dialog-header" class="sr-only">Search code, repositories, users, issues, pull requests...</h1>
    <div class="Overlay-body Overlay-body--paddingNone">
      
          <div data-view-component="true">        <div class="search-suggestions position-absolute width-full color-shadow-large border color-fg-default color-bg-default overflow-hidden d-flex flex-column query-builder-container" style="border-radius: 12px;" data-target="qbsearch-input.queryBuilderContainer" hidden="">
          <!-- '"` --><!-- </textarea></xmp> --><form id="query-builder-test-form" action="https://github.com/karl-sketch/DAP/blob/main/script.js" accept-charset="UTF-8" method="get">
  <query-builder data-target="qbsearch-input.queryBuilder" id="query-builder-query-builder-test" data-filter-key=":" data-view-component="true" class="QueryBuilder search-query-builder" data-min-width="300" data-catalyst="">
    <div class="FormControl FormControl--fullWidth">
      <label id="query-builder-test-label" for="query-builder-test" class="FormControl-label sr-only">
        Search
      </label>
      <div class="QueryBuilder-StyledInput width-fit " data-target="query-builder.styledInput">
          <span id="query-builder-test-leadingvisual-wrap" class="FormControl-input-leadingVisualWrap QueryBuilder-leadingVisualWrap">
            <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-search FormControl-input-leadingVisual">
    <path d="M10.68 11.74a6 6 0 0 1-7.922-8.982 6 6 0 0 1 8.982 7.922l3.04 3.04a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215ZM11.5 7a4.499 4.499 0 1 0-8.997 0A4.499 4.499 0 0 0 11.5 7Z"></path>
</svg>
          </span>
        <div data-target="query-builder.styledInputContainer" class="QueryBuilder-StyledInputContainer">
          <div aria-hidden="true" class="QueryBuilder-StyledInputContent" data-target="query-builder.styledInputContent"></div>
          <div class="QueryBuilder-InputWrapper">
            <div aria-hidden="true" class="QueryBuilder-Sizer" data-target="query-builder.sizer"><span></span></div>
            <input id="query-builder-test" name="query-builder-test" value="" autocomplete="off" type="text" role="combobox" spellcheck="false" aria-expanded="false" aria-describedby="validation-82948c84-61b8-485a-97c4-5b5350555453" data-target="query-builder.input" data-action="
          input:query-builder#inputChange
          blur:query-builder#inputBlur
          keydown:query-builder#inputKeydown
          focus:query-builder#inputFocus
        " data-view-component="true" class="FormControl-input QueryBuilder-Input FormControl-medium" aria-controls="query-builder-test-results" aria-autocomplete="list" aria-haspopup="listbox" style="width: 300px;">
          </div>
        </div>
          <span class="sr-only" id="query-builder-test-clear">Clear</span>
          <button role="button" id="query-builder-test-clear-button" aria-labelledby="query-builder-test-clear query-builder-test-label" data-target="query-builder.clearButton" data-action="
                click:query-builder#clear
                focus:query-builder#clearButtonFocus
                blur:query-builder#clearButtonBlur
              " variant="small" hidden="" type="button" data-view-component="true" class="Button Button--iconOnly Button--invisible Button--medium mr-1 px-2 py-0 d-flex flex-items-center rounded-1 color-fg-muted">  <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-x-circle-fill Button-visual">
    <path d="M2.343 13.657A8 8 0 1 1 13.658 2.343 8 8 0 0 1 2.343 13.657ZM6.03 4.97a.751.751 0 0 0-1.042.018.751.751 0 0 0-.018 1.042L6.94 8 4.97 9.97a.749.749 0 0 0 .326 1.275.749.749 0 0 0 .734-.215L8 9.06l1.97 1.97a.749.749 0 0 0 1.275-.326.749.749 0 0 0-.215-.734L9.06 8l1.97-1.97a.749.749 0 0 0-.326-1.275.749.749 0 0 0-.734.215L8 6.94Z"></path>
</svg>
</button>

      </div>
      <template id="search-icon"></template>

<template id="code-icon"></template>

<template id="file-code-icon"></template>

<template id="history-icon"></template>

<template id="repo-icon"></template>

<template id="bookmark-icon"></template>

<template id="plus-circle-icon"></template>

<template id="circle-icon"></template>

<template id="trash-icon"></template>

<template id="team-icon"></template>

<template id="project-icon"></template>

<template id="pencil-icon"></template>

<template id="copilot-icon"></template>

<template id="copilot-error-icon"></template>

<template id="workflow-icon"></template>

<template id="book-icon"></template>

<template id="code-review-icon"></template>

<template id="codespaces-icon"></template>

<template id="comment-icon"></template>

<template id="comment-discussion-icon"></template>

<template id="organization-icon"></template>

<template id="rocket-icon"></template>

<template id="shield-check-icon"></template>

<template id="heart-icon"></template>

<template id="server-icon"></template>

<template id="globe-icon"></template>

<template id="issue-opened-icon"></template>

<template id="device-mobile-icon"></template>

<template id="package-icon"></template>

<template id="credit-card-icon"></template>

<template id="play-icon"></template>

<template id="gift-icon"></template>

<template id="code-square-icon"></template>

<template id="device-desktop-icon"></template>

        <div class="position-relative">
                <ul role="listbox" class="ActionListWrap QueryBuilder-ListWrap" aria-label="Suggestions" data-action="
                    combobox-commit:query-builder#comboboxCommit
                    mousedown:query-builder#resultsMousedown
                  " data-target="query-builder.resultsList" data-persist-list="false" id="query-builder-test-results" tabindex="-1"></ul>
        </div>
      <div class="FormControl-inlineValidation" id="validation-82948c84-61b8-485a-97c4-5b5350555453" hidden="hidden">
        <span class="FormControl-inlineValidation--visual">
          <svg aria-hidden="true" height="12" viewBox="0 0 12 12" version="1.1" width="12" data-view-component="true" class="octicon octicon-alert-fill">
    <path d="M4.855.708c.5-.896 1.79-.896 2.29 0l4.675 8.351a1.312 1.312 0 0 1-1.146 1.954H1.33A1.313 1.313 0 0 1 .183 9.058ZM7 7V3H5v4Zm-1 3a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"></path>
</svg>
        </span>
        <span></span>
</div>    </div>
    <div data-target="query-builder.screenReaderFeedback" aria-live="polite" aria-atomic="true" class="sr-only">0 suggestions.</div>
</query-builder></form>
          <div class="d-flex flex-row color-fg-muted px-3 text-small color-bg-default search-feedback-prompt">
            <a target="_blank" href="https://docs.github.com/search-github/github-code-search/understanding-github-code-search-syntax" data-view-component="true" class="Link color-fg-accent text-normal ml-2">Search syntax tips</a>            <div class="d-flex flex-1"></div>
              <button data-action="click:qbsearch-input#showFeedbackDialog" type="button" data-view-component="true" class="Button--link Button--medium Button color-fg-accent text-normal ml-2">  <span class="Button-content">
    <span class="Button-label">Give feedback</span>
  </span>
</button>
          </div>
        </div>
</div>

    </div>
</modal-dialog></div>
  </div>
  <div data-action="click:qbsearch-input#retract" class="dark-backdrop position-fixed" hidden="" data-target="qbsearch-input.darkBackdrop"></div>
  <div class="color-fg-default">
    
<dialog-helper>
  <dialog data-target="qbsearch-input.feedbackDialog" data-action="close:qbsearch-input#handleDialogClose cancel:qbsearch-input#handleDialogClose" id="feedback-dialog" aria-modal="true" aria-labelledby="feedback-dialog-title" aria-describedby="feedback-dialog-description" data-view-component="true" class="Overlay Overlay-whenNarrow Overlay--size-medium Overlay--motion-scaleFade Overlay--disableScroll">
    <div data-view-component="true" class="Overlay-header">
  <div class="Overlay-headerContentWrap">
    <div class="Overlay-titleWrap">
      <h1 class="Overlay-title " id="feedback-dialog-title">
        Provide feedback
      </h1>
        
    </div>
    <div class="Overlay-actionWrap">
      <button data-close-dialog-id="feedback-dialog" aria-label="Close" type="button" data-view-component="true" class="close-button Overlay-closeButton"><svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-x">
    <path d="M3.72 3.72a.75.75 0 0 1 1.06 0L8 6.94l3.22-3.22a.749.749 0 0 1 1.275.326.749.749 0 0 1-.215.734L9.06 8l3.22 3.22a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215L8 9.06l-3.22 3.22a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042L6.94 8 3.72 4.78a.75.75 0 0 1 0-1.06Z"></path>
</svg></button>
    </div>
  </div>
  
</div>
      <scrollable-region data-labelled-by="feedback-dialog-title" data-catalyst="" style="overflow: auto;">
        <div data-view-component="true" class="Overlay-body">        <!-- '"` --><!-- </textarea></xmp> --><form id="code-search-feedback-form" data-turbo="false" action="https://github.com/search/feedback" accept-charset="UTF-8" method="post"><input type="hidden" name="authenticity_token" value="b2eodP2XVPcS71mNPJx4CUV082xKPnFZ_1HmFuz5VHCYmzwq-IeBwUAmCisYUVL_OKRNR09aWMKtHveJbGofIw">
          <p>We read every piece of feedback, and take your input very seriously.</p>
          <textarea name="feedback" class="form-control width-full mb-2" style="height: 120px" id="feedback"></textarea>
          <input name="include_email" id="include_email" aria-label="Include my email address so I can be contacted" class="form-control mr-2" type="checkbox">
          <label for="include_email" style="font-weight: normal">Include my email address so I can be contacted</label>
</form></div>
      </scrollable-region>
      <div data-view-component="true" class="Overlay-footer Overlay-footer--alignEnd">          <button data-close-dialog-id="feedback-dialog" type="button" data-view-component="true" class="btn">    Cancel
</button>
          <button form="code-search-feedback-form" data-action="click:qbsearch-input#submitFeedback" type="submit" data-view-component="true" class="btn-primary btn">    Submit feedback
</button>
</div>
</dialog></dialog-helper>

    <custom-scopes data-target="qbsearch-input.customScopesManager" data-catalyst="">
    
<dialog-helper>
  <dialog data-target="custom-scopes.customScopesModalDialog" data-action="close:qbsearch-input#handleDialogClose cancel:qbsearch-input#handleDialogClose" id="custom-scopes-dialog" aria-modal="true" aria-labelledby="custom-scopes-dialog-title" aria-describedby="custom-scopes-dialog-description" data-view-component="true" class="Overlay Overlay-whenNarrow Overlay--size-medium Overlay--motion-scaleFade Overlay--disableScroll">
    <div data-view-component="true" class="Overlay-header Overlay-header--divided">
  <div class="Overlay-headerContentWrap">
    <div class="Overlay-titleWrap">
      <h1 class="Overlay-title " id="custom-scopes-dialog-title">
        Saved searches
      </h1>
        <h2 id="custom-scopes-dialog-description" class="Overlay-description">Use saved searches to filter your results more quickly</h2>
    </div>
    <div class="Overlay-actionWrap">
      <button data-close-dialog-id="custom-scopes-dialog" aria-label="Close" type="button" data-view-component="true" class="close-button Overlay-closeButton"><svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-x">
    <path d="M3.72 3.72a.75.75 0 0 1 1.06 0L8 6.94l3.22-3.22a.749.749 0 0 1 1.275.326.749.749 0 0 1-.215.734L9.06 8l3.22 3.22a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215L8 9.06l-3.22 3.22a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042L6.94 8 3.72 4.78a.75.75 0 0 1 0-1.06Z"></path>
</svg></button>
    </div>
  </div>
  
</div>
      <scrollable-region data-labelled-by="custom-scopes-dialog-title" data-catalyst="" style="overflow: auto;">
        <div data-view-component="true" class="Overlay-body">        <div data-target="custom-scopes.customScopesModalDialogFlash"></div>

        <div hidden="" class="create-custom-scope-form" data-target="custom-scopes.createCustomScopeForm">
        <!-- '"` --><!-- </textarea></xmp> --><form id="custom-scopes-dialog-form" data-turbo="false" action="https://github.com/search/custom_scopes" accept-charset="UTF-8" method="post"><input type="hidden" name="authenticity_token" value="K8BvRfZQTPVHzleNxULfQ2D0KR9OYTyjwdN1757qsNQnweK9yjQusMWes7Bs9-FQqx7I4XjEZFz5OZOANA71sg">
          <div data-target="custom-scopes.customScopesModalDialogFlash"></div>

          <input type="hidden" id="custom_scope_id" name="custom_scope_id" data-target="custom-scopes.customScopesIdField">

          <div class="form-group">
            <label for="custom_scope_name">Name</label>
            <auto-check src="/search/custom_scopes/check_name" required="">
              <input type="text" name="custom_scope_name" id="custom_scope_name" data-target="custom-scopes.customScopesNameField" class="form-control" autocomplete="off" placeholder="github-ruby" required="" maxlength="50" spellcheck="false">
              <input type="hidden" value="dxnqiudwHP0gmE8U_fKXrgQLgGIJETALlHuPBGZ7sE52hxqg1EIe5ECkf2Ork43436DaFA9iuP2Zf0A-Xf8X7A" data-csrf="true">
            </auto-check>
          </div>

          <div class="form-group">
            <label for="custom_scope_query">Query</label>
            <input type="text" name="custom_scope_query" id="custom_scope_query" data-target="custom-scopes.customScopesQueryField" class="form-control" autocomplete="off" placeholder="(repo:mona/a OR repo:mona/b) AND lang:python" required="" maxlength="500">
          </div>

          <p class="text-small color-fg-muted">
            To see all available qualifiers, see our <a class="Link--inTextBlock" href="https://docs.github.com/search-github/github-code-search/understanding-github-code-search-syntax">documentation</a>.
          </p>
</form>        </div>

        <div data-target="custom-scopes.manageCustomScopesForm">
          <div data-target="custom-scopes.list"></div>
        </div>

</div>
      </scrollable-region>
      <div data-view-component="true" class="Overlay-footer Overlay-footer--alignEnd Overlay-footer--divided">          <button data-action="click:custom-scopes#customScopesCancel" type="button" data-view-component="true" class="btn">    Cancel
</button>
          <button form="custom-scopes-dialog-form" data-action="click:custom-scopes#customScopesSubmit" data-target="custom-scopes.customScopesSubmitButton" type="submit" data-view-component="true" class="btn-primary btn">    Create saved search
</button>
</div>
</dialog></dialog-helper>
    </custom-scopes>
  </div>
</qbsearch-input>  <input type="hidden" value="vKiMkIJP3U5ARelXV3Kuadi14nCvkJ-l8B-l6xg4oZqDXIOe0EBi3TiZB3-7J3pn55v4dVnqQu80my4YCexv4w" data-csrf="true" class="js-data-jump-to-suggestions-path-csrf">


              </div>

            
              <div class="AppHeader-CopilotChat hide-sm hide-md">
  <div class="d-flex">
    <react-partial-anchor data-catalyst="">
        <a href="https://github.com/copilot" data-target="react-partial-anchor.anchor" id="copilot-chat-header-button" aria-labelledby="tooltip-64624c5f-c2fb-4f1a-ad18-006a5b7f5c8f" data-view-component="true" class="Button Button--iconOnly Button--secondary Button--medium AppHeader-button AppHeader-buttonLeft">  <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-copilot Button-visual">
    <path d="M7.998 15.035c-4.562 0-7.873-2.914-7.998-3.749V9.338c.085-.628.677-1.686 1.588-2.065.013-.07.024-.143.036-.218.029-.183.06-.384.126-.612-.201-.508-.254-1.084-.254-1.656 0-.87.128-1.769.693-2.484.579-.733 1.494-1.124 2.724-1.261 1.206-.134 2.262.034 2.944.765.05.053.096.108.139.165.044-.057.094-.112.143-.165.682-.731 1.738-.899 2.944-.765 1.23.137 2.145.528 2.724 1.261.566.715.693 1.614.693 2.484 0 .572-.053 1.148-.254 1.656.066.228.098.429.126.612.012.076.024.148.037.218.924.385 1.522 1.471 1.591 2.095v1.872c0 .766-3.351 3.795-8.002 3.795Zm0-1.485c2.28 0 4.584-1.11 5.002-1.433V7.862l-.023-.116c-.49.21-1.075.291-1.727.291-1.146 0-2.059-.327-2.71-.991A3.222 3.222 0 0 1 8 6.303a3.24 3.24 0 0 1-.544.743c-.65.664-1.563.991-2.71.991-.652 0-1.236-.081-1.727-.291l-.023.116v4.255c.419.323 2.722 1.433 5.002 1.433ZM6.762 2.83c-.193-.206-.637-.413-1.682-.297-1.019.113-1.479.404-1.713.7-.247.312-.369.789-.369 1.554 0 .793.129 1.171.308 1.371.162.181.519.379 1.442.379.853 0 1.339-.235 1.638-.54.315-.322.527-.827.617-1.553.117-.935-.037-1.395-.241-1.614Zm4.155-.297c-1.044-.116-1.488.091-1.681.297-.204.219-.359.679-.242 1.614.091.726.303 1.231.618 1.553.299.305.784.54 1.638.54.922 0 1.28-.198 1.442-.379.179-.2.308-.578.308-1.371 0-.765-.123-1.242-.37-1.554-.233-.296-.693-.587-1.713-.7Z"></path><path d="M6.25 9.037a.75.75 0 0 1 .75.75v1.501a.75.75 0 0 1-1.5 0V9.787a.75.75 0 0 1 .75-.75Zm4.25.75v1.501a.75.75 0 0 1-1.5 0V9.787a.75.75 0 0 1 1.5 0Z"></path>
</svg>
</a><tool-tip id="tooltip-64624c5f-c2fb-4f1a-ad18-006a5b7f5c8f" for="copilot-chat-header-button" popover="manual" data-direction="s" data-type="label" data-view-component="true" class="sr-only position-absolute" aria-hidden="true" role="tooltip"><template shadowrootmode="open"><style>
      :host {
        --tooltip-top: var(--tool-tip-position-top, 0);
        --tooltip-left: var(--tool-tip-position-left, 0);
        padding: var(--overlay-paddingBlock-condensed) var(--overlay-padding-condensed) !important;
        font: var(--text-body-shorthand-small);
        color: var(--tooltip-fgColor, var(--fgColor-onEmphasis)) !important;
        text-align: center;
        text-decoration: none;
        text-shadow: none;
        text-transform: none;
        letter-spacing: normal;
        word-wrap: break-word;
        white-space: pre;
        background: var(--tooltip-bgColor, var(--bgColor-emphasis)) !important;
        border-radius: var(--borderRadius-medium);
        border: 0 !important;
        opacity: 0;
        max-width: var(--overlay-width-small);
        word-wrap: break-word;
        white-space: normal;
        width: max-content !important;
        inset: var(--tooltip-top) auto auto var(--tooltip-left) !important;
        overflow: visible !important;
        text-wrap: balance;
      }

      :host(:is(.tooltip-n, .tooltip-nw, .tooltip-ne)) {
        --tooltip-top: calc(var(--tool-tip-position-top, 0) - var(--overlay-offset, 0.25rem));
        --tooltip-left: var(--tool-tip-position-left);
      }

      :host(:is(.tooltip-s, .tooltip-sw, .tooltip-se)) {
        --tooltip-top: calc(var(--tool-tip-position-top, 0) + var(--overlay-offset, 0.25rem));
        --tooltip-left: var(--tool-tip-position-left);
      }

      :host(.tooltip-w) {
        --tooltip-top: var(--tool-tip-position-top);
        --tooltip-left: calc(var(--tool-tip-position-left, 0) - var(--overlay-offset, 0.25rem));
      }

      :host(.tooltip-e) {
        --tooltip-top: var(--tool-tip-position-top);
        --tooltip-left: calc(var(--tool-tip-position-left, 0) + var(--overlay-offset, 0.25rem));
      }

      :host:after{
        position: absolute;
        display: block;
        right: 0;
        left: 0;
        height: var(--overlay-offset, 0.25rem);
        content: "";
      }

      :host(.tooltip-s):after,
      :host(.tooltip-se):after,
      :host(.tooltip-sw):after {
        bottom: 100%
      }

      :host(.tooltip-n):after,
      :host(.tooltip-ne):after,
      :host(.tooltip-nw):after {
        top: 100%;
      }

      @keyframes tooltip-appear {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }

      :host(:popover-open),
      :host(:popover-open):before {
        animation-name: tooltip-appear;
        animation-duration: .1s;
        animation-fill-mode: forwards;
        animation-timing-function: ease-in;
      }

      :host(.\:popover-open) {
        animation-name: tooltip-appear;
        animation-duration: .1s;
        animation-fill-mode: forwards;
        animation-timing-function: ease-in;
      }

      @media (forced-colors: active) {
        :host {
          outline: solid 1px transparent;
        }

        :host:before {
          display: none;
        }
      }
    </style><slot></slot></template>Chat with Copilot</tool-tip>

      
    
        <script crossorigin="anonymous" type="application/javascript" src="./script_files/18312-17646a9d1ca3.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/40420-d22dc985a766.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/347-d8794b0e68a7.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/52049-aa86186cd7dd.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/37051-cb8690bd8a08.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/62318-1533a458c2ff.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/30997-43b688803191.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/3025-200b7a2398ee.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/11048-be31fb33a225.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/37294-9984905201d5.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/30721-5cbde854429a.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/2635-9fb4746cabf6.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/81171-0132ed576c5f.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/10306-411cb6fb448e.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/4817-8a2689aded16.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/28902-06cf38827ce2.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/36982-2ff55885e9dc.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/78328-65445c076a54.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/92687-ecd4570b9154.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/34031-80252173b2e1.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/74689-73829663c507.js.download" defer="defer"></script>
<script crossorigin="anonymous" type="application/javascript" src="./script_files/copilot-chat-8b01d9f70fcf.js.download" defer="defer"></script>
<link crossorigin="anonymous" media="all" rel="stylesheet" href="./script_files/primer-react.2ed7297523f7a189873b.module.css">
<link crossorigin="anonymous" media="all" rel="stylesheet" href="./script_files/74689.f570a711f15e11cc2509.module.css">
<link crossorigin="anonymous" media="all" rel="stylesheet" href="./script_files/copilot-chat.0a095c2859374624b7e6.module.css">
        <link crossorigin="anonymous" media="all" rel="stylesheet" href="./script_files/copilot-markdown-rendering-ddd978d4a7c0.css">
        <link crossorigin="anonymous" media="all" rel="stylesheet" href="./script_files/primer-react.2ed7297523f7a189873b.module.css">
<link crossorigin="anonymous" media="all" rel="stylesheet" href="./script_files/74689.f570a711f15e11cc2509.module.css">
<link crossorigin="anonymous" media="all" rel="stylesheet" href="./script_files/copilot-chat.0a095c2859374624b7e6.module.css">

<react-partial partial-name="copilot-chat" data-ssr="false" data-attempted-ssr="false" data-react-profiling="false" data-catalyst="" class="loaded">
  
  <script type="application/json" data-target="react-partial.embeddedData">{"props":{"currentTopic":{"id":1095346741,"name":"DAP","ownerLogin":"karl-sketch","ownerType":"User","readmePath":"README.md","description":null,"commitOID":"34139a1a2362c81cf71a1ed8722b9fda9808b7ea","ref":"refs/heads/main","refInfo":{"name":"main","type":"branch"},"visibility":"public","languages":[{"name":"JavaScript","percent":44.4},{"name":"HTML","percent":32.0},{"name":"CSS","percent":23.6}],"customInstructions":[],"defaultBranch":"main","ownerAvatarUrl":"https://avatars.githubusercontent.com/u/199311458?v=4"},"findFileWorkerPath":"/assets-cdn/worker/find-file-worker-0cea8c6113ab.js","renderPopover":false,"renderBetaLabel":false,"chatIsVisible":true,"chatVisibleSettingPath":"/users/lizamiebenzal79-gif/copilot_chat/settings/copilot_chat_visibility","ssoOrganizations":[],"apiVersion":"2025-05-01","agentsPath":"/github-copilot/chat/agents","apiURL":"https://api.individual.githubcopilot.com","currentUserLogin":"lizamiebenzal79-gif","customInstructions":null,"renderKnowledgeBases":false,"customCopilotsEnabled":false,"optedInToPreviewFeatures":false,"optedInToUserFeedback":false,"renderAttachKnowledgeBaseHerePopover":true,"renderKnowledgeBaseAttachedToChatPopover":true,"personalInstructions":null,"graphqlApiUrl":"/copilot/loops/loops_execution","loopsClientUrl":"/copilot/loops/client","reviewLab":false,"realIp":null,"scrollToTop":false,"hasCEorCBAccess":false,"licenseType":"unlicensed","plan":null,"quotas":{"limits":{"premiumInteractions":0},"remaining":{"premiumInteractions":0,"chatPercentage":0.0,"premiumInteractionsPercentage":0.0},"resetDate":"2025-12-01","overagesEnabled":false},"icebreakers":[{"type":"functional","data":[{"id":"create-bug-issue","message":"Hi Copilot! Could you please start a draft issue for a bug? Once you've created the draft issue, if you need more information, ask me 1-2 key questions. If you also think I should upload any information or images that would help write the bug issue, let me know.","titleHtml":"Create an issue for a bug","icon":"issue-opened","color":"var(--display-green-fgColor)"},{"id":"summarize-pulls","message":"Hi Copilot! Could you help summarize a pull request? I'd like to know its purpose and the key changes made. Please include details about the problem it solves, new features or functionality introduced, any breaking changes, testing done, and documentation updates. Thank you!","titleHtml":"Summarize a pull request","icon":"git-pull-request","color":"var(--display-green-fgColor)"},{"id":"code-feedback","message":"Hi Copilot! Please review my code for best practices, readability, performance, and potential bugs. First, prompt me to provide the link to the relevant GitHub repository or file. Then, offer concrete suggestions for improvement, explain any issues you discover, and provide example corrections where appropriate.","titleHtml":"Get code feedback","icon":"code","color":"var(--display-gray-fgColor)"},{"id":"next-steps-issue","message":"Hi Copilot! Could you suggest the next actionable steps for an issue, based on either the provided issue link or a copy pasted description?","titleHtml":"Suggest next steps for an issue","icon":"issue-opened","color":"var(--display-green-fgColor)"},{"id":"understand-arch-diagram","message":"Hi Copilot! Could you please help me interpret this architecture diagram?","titleHtml":"Interpret an architecture diagram","icon":"eye","color":"var(--display-purple-fgColor)"},{"id":"create-profile-readme","message":"Hi Copilot! Please create a standout profile README for $$USERNAME$$. Ask me for any key details (such as my profession, top skills, favorite projects, or social links) that would help you personalize it.","titleHtml":"Create a profile README for me","icon":"rocket","color":"var(--display-pink-fgColor)"},{"id":"my-open-pulls","message":"Hi Copilot! Can you please find my open pull requests?","titleHtml":"My open pull requests","icon":"git-pull-request","color":"var(--display-green-fgColor)"},{"id":"make-pong","message":"Hi Copilot! Could you generate a simple Pong game utilizing HTML, CSS, and JavaScript? The player should control the left paddle with their mouse, and the right paddle should be controlled automatically by a basic AI. Make sure the game includes a bouncing ball and collision detection for paddles and walls. Please provide the code for all three components: the HTML file, the CSS file, and the JavaScript file directly within the chat window. Thanks!","titleHtml":"Make a Pong game","icon":"code","color":"var(--display-gray-fgColor)"}]},{"type":"instructional","data":[]},{"type":"interactional","data":[{"id":"to-do-app-local-storage","message":"Create a to-do list application with local storage functionality.","titleHtml":"To-do list with local storage","icon":"code","color":"var(--display-gray-fgColor)"},{"id":"digital-clock-time-zones","message":"Create a digital clock that displays the current time in different time zones.","titleHtml":"A digital time zone clock","icon":"code","color":"var(--display-gray-fgColor)"},{"id":"weather-dashboard-app","message":"Develop a weather dashboard that fetches data from a public weather API.","titleHtml":"Develop a weather dashboard","icon":"code","color":"var(--display-gray-fgColor)"},{"id":"create-joke-generator","message":"Create a random joke generator using an external API.","titleHtml":"Create a joke generator","icon":"code","color":"var(--display-gray-fgColor)"}]}],"canShareThread":true,"thirdPartyMcpAllowed":false}}</script>
  <div data-target="react-partial.reactRoot"><div class="CopilotChat-module__CopilotChatContainer--fWXmM"></div><div class="PortalContainerUtils-module__chatPortalContainer--Otmle"></div><script type="application/json" id="__PRIMER_DATA_:r2h:__">{"resolvedServerColorMode":"day"}</script></div>
</react-partial>



      </react-partial-anchor>
    <div class="position-relative">
      
        <react-partial-anchor data-catalyst="">
          <button id="global-copilot-menu-button" data-target="react-partial-anchor.anchor" aria-expanded="false" aria-labelledby="tooltip-cd1934da-5986-41ca-907e-b79eaac3ce55" type="button" data-view-component="true" class="Button Button--iconOnly Button--secondary Button--medium AppHeader-button AppHeader-buttonRight" aria-haspopup="true">  <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-triangle-down Button-visual">
    <path d="m4.427 7.427 3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z"></path>
</svg>
</button><tool-tip id="tooltip-cd1934da-5986-41ca-907e-b79eaac3ce55" for="global-copilot-menu-button" popover="manual" data-direction="s" data-type="label" data-view-component="true" class="position-absolute sr-only" aria-hidden="true" role="tooltip" style="--tool-tip-position-top: 48px; --tool-tip-position-left: 1038.15625px;"><template shadowrootmode="open"><style>
      :host {
        --tooltip-top: var(--tool-tip-position-top, 0);
        --tooltip-left: var(--tool-tip-position-left, 0);
        padding: var(--overlay-paddingBlock-condensed) var(--overlay-padding-condensed) !important;
        font: var(--text-body-shorthand-small);
        color: var(--tooltip-fgColor, var(--fgColor-onEmphasis)) !important;
        text-align: center;
        text-decoration: none;
        text-shadow: none;
        text-transform: none;
        letter-spacing: normal;
        word-wrap: break-word;
        white-space: pre;
        background: var(--tooltip-bgColor, var(--bgColor-emphasis)) !important;
        border-radius: var(--borderRadius-medium);
        border: 0 !important;
        opacity: 0;
        max-width: var(--overlay-width-small);
        word-wrap: break-word;
        white-space: normal;
        width: max-content !important;
        inset: var(--tooltip-top) auto auto var(--tooltip-left) !important;
        overflow: visible !important;
        text-wrap: balance;
      }

      :host(:is(.tooltip-n, .tooltip-nw, .tooltip-ne)) {
        --tooltip-top: calc(var(--tool-tip-position-top, 0) - var(--overlay-offset, 0.25rem));
        --tooltip-left: var(--tool-tip-position-left);
      }

      :host(:is(.tooltip-s, .tooltip-sw, .tooltip-se)) {
        --tooltip-top: calc(var(--tool-tip-position-top, 0) + var(--overlay-offset, 0.25rem));
        --tooltip-left: var(--tool-tip-position-left);
      }

      :host(.tooltip-w) {
        --tooltip-top: var(--tool-tip-position-top);
        --tooltip-left: calc(var(--tool-tip-position-left, 0) - var(--overlay-offset, 0.25rem));
      }

      :host(.tooltip-e) {
        --tooltip-top: var(--tool-tip-position-top);
        --tooltip-left: calc(var(--tool-tip-position-left, 0) + var(--overlay-offset, 0.25rem));
      }

      :host:after{
        position: absolute;
        display: block;
        right: 0;
        left: 0;
        height: var(--overlay-offset, 0.25rem);
        content: "";
      }

      :host(.tooltip-s):after,
      :host(.tooltip-se):after,
      :host(.tooltip-sw):after {
        bottom: 100%
      }

      :host(.tooltip-n):after,
      :host(.tooltip-ne):after,
      :host(.tooltip-nw):after {
        top: 100%;
      }

      @keyframes tooltip-appear {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }

      :host(:popover-open),
      :host(:popover-open):before {
        animation-name: tooltip-appear;
        animation-duration: .1s;
        animation-fill-mode: forwards;
        animation-timing-function: ease-in;
      }

      :host(.\:popover-open) {
        animation-name: tooltip-appear;
        animation-duration: .1s;
        animation-fill-mode: forwards;
        animation-timing-function: ease-in;
      }

      @media (forced-colors: active) {
        :host {
          outline: solid 1px transparent;
        }

        :host:before {
          display: none;
        }
      }
    </style><slot></slot></template>Open Copilot…</tool-tip>

          
        
            <link crossorigin="anonymous" media="all" rel="stylesheet" href="./script_files/primer-react.2ed7297523f7a189873b.module.css">
<link crossorigin="anonymous" media="all" rel="stylesheet" href="./script_files/global-copilot-menu.9d926f69ee309a45d0df.module.css">

<react-partial partial-name="global-copilot-menu" data-ssr="false" data-attempted-ssr="false" data-react-profiling="false" data-catalyst="" class="loaded">
  
  <script type="application/json" data-target="react-partial.embeddedData">{"props":{"repository":{"id":1095346741,"name":"DAP","ownerLogin":"karl-sketch"}}}</script>
  <div data-target="react-partial.reactRoot"><div class="d-none"></div><script type="application/json" id="__PRIMER_DATA_:r25:__">{"resolvedServerColorMode":"day"}</script></div>
</react-partial>


          </react-partial-anchor>
    </div>
  </div>
</div>


            <div class="AppHeader-actions position-relative">
                 <react-partial-anchor data-catalyst="">
      <button id="global-create-menu-anchor" aria-label="Create something new" data-target="react-partial-anchor.anchor" type="button" data-view-component="true" class="AppHeader-button AppHeader-button--dropdown global-create-button Button--secondary Button--medium Button width-auto color-fg-muted" aria-describedby="tooltip-4ea66ebc-0e25-4137-8355-c722f63b2629" aria-expanded="false" aria-haspopup="true">  <span class="Button-content">
      <span class="Button-visual Button-leadingVisual">
        <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-plus">
    <path d="M7.75 2a.75.75 0 0 1 .75.75V7h4.25a.75.75 0 0 1 0 1.5H8.5v4.25a.75.75 0 0 1-1.5 0V8.5H2.75a.75.75 0 0 1 0-1.5H7V2.75A.75.75 0 0 1 7.75 2Z"></path>
</svg>
      </span>
    <span class="Button-label"><svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-triangle-down">
    <path d="m4.427 7.427 3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z"></path>
</svg></span>
  </span>
</button><tool-tip id="tooltip-4ea66ebc-0e25-4137-8355-c722f63b2629" for="global-create-menu-anchor" popover="manual" data-direction="s" data-type="description" data-view-component="true" class="sr-only position-absolute" role="tooltip"><template shadowrootmode="open"><style>
      :host {
        --tooltip-top: var(--tool-tip-position-top, 0);
        --tooltip-left: var(--tool-tip-position-left, 0);
        padding: var(--overlay-paddingBlock-condensed) var(--overlay-padding-condensed) !important;
        font: var(--text-body-shorthand-small);
        color: var(--tooltip-fgColor, var(--fgColor-onEmphasis)) !important;
        text-align: center;
        text-decoration: none;
        text-shadow: none;
        text-transform: none;
        letter-spacing: normal;
        word-wrap: break-word;
        white-space: pre;
        background: var(--tooltip-bgColor, var(--bgColor-emphasis)) !important;
        border-radius: var(--borderRadius-medium);
        border: 0 !important;
        opacity: 0;
        max-width: var(--overlay-width-small);
        word-wrap: break-word;
        white-space: normal;
        width: max-content !important;
        inset: var(--tooltip-top) auto auto var(--tooltip-left) !important;
        overflow: visible !important;
        text-wrap: balance;
      }

      :host(:is(.tooltip-n, .tooltip-nw, .tooltip-ne)) {
        --tooltip-top: calc(var(--tool-tip-position-top, 0) - var(--overlay-offset, 0.25rem));
        --tooltip-left: var(--tool-tip-position-left);
      }

      :host(:is(.tooltip-s, .tooltip-sw, .tooltip-se)) {
        --tooltip-top: calc(var(--tool-tip-position-top, 0) + var(--overlay-offset, 0.25rem));
        --tooltip-left: var(--tool-tip-position-left);
      }

      :host(.tooltip-w) {
        --tooltip-top: var(--tool-tip-position-top);
        --tooltip-left: calc(var(--tool-tip-position-left, 0) - var(--overlay-offset, 0.25rem));
      }

      :host(.tooltip-e) {
        --tooltip-top: var(--tool-tip-position-top);
        --tooltip-left: calc(var(--tool-tip-position-left, 0) + var(--overlay-offset, 0.25rem));
      }

      :host:after{
        position: absolute;
        display: block;
        right: 0;
        left: 0;
        height: var(--overlay-offset, 0.25rem);
        content: "";
      }

      :host(.tooltip-s):after,
      :host(.tooltip-se):after,
      :host(.tooltip-sw):after {
        bottom: 100%
      }

      :host(.tooltip-n):after,
      :host(.tooltip-ne):after,
      :host(.tooltip-nw):after {
        top: 100%;
      }

      @keyframes tooltip-appear {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }

      :host(:popover-open),
      :host(:popover-open):before {
        animation-name: tooltip-appear;
        animation-duration: .1s;
        animation-fill-mode: forwards;
        animation-timing-function: ease-in;
      }

      :host(.\:popover-open) {
        animation-name: tooltip-appear;
        animation-duration: .1s;
        animation-fill-mode: forwards;
        animation-timing-function: ease-in;
      }

      @media (forced-colors: active) {
        :host {
          outline: solid 1px transparent;
        }

        :host:before {
          display: none;
        }
      }
    </style><slot></slot></template>Create new…</tool-tip>

      
    
        <link crossorigin="anonymous" media="all" rel="stylesheet" href="./script_files/primer-react.2ed7297523f7a189873b.module.css">
<link crossorigin="anonymous" media="all" rel="stylesheet" href="./script_files/global-create-menu.30736d4aa7b2b246dd6f.module.css">

<react-partial partial-name="global-create-menu" data-ssr="false" data-attempted-ssr="false" data-react-profiling="false" data-catalyst="" class="loaded">
  
  <script type="application/json" data-target="react-partial.embeddedData">{"props":{"showCreateRepo":true,"showImportRepo":true,"showCodespaces":true,"showSpark":false,"showCodingAgent":false,"showGist":true,"showCreateOrg":true,"showCreateProject":false,"showCreateLegacyProject":false,"showCreateIssue":true,"createProjectUrl":"/lizamiebenzal79-gif?tab=projects","org":null,"owner":"karl-sketch","repo":"DAP"}}</script>
  <div data-target="react-partial.reactRoot"><script type="application/json" id="__PRIMER_DATA_:r29:__">{"resolvedServerColorMode":"day"}</script></div>
</react-partial>


      </react-partial-anchor>


                <a href="https://github.com/issues" data-analytics-event="{&quot;category&quot;:&quot;Global navigation&quot;,&quot;action&quot;:&quot;ISSUES_HEADER&quot;,&quot;label&quot;:null}" id="icon-button-7d7f30f2-b67a-4ae8-a970-c17c07c7ce66" aria-labelledby="tooltip-d60cee06-0804-46c5-8764-0621ccbc0bd5" data-view-component="true" class="Button Button--iconOnly Button--secondary Button--medium AppHeader-button color-fg-muted">  <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-issue-opened Button-visual">
    <path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"></path><path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Z"></path>
</svg>
</a><tool-tip id="tooltip-d60cee06-0804-46c5-8764-0621ccbc0bd5" for="icon-button-7d7f30f2-b67a-4ae8-a970-c17c07c7ce66" popover="manual" data-direction="s" data-type="label" data-view-component="true" class="position-absolute sr-only" aria-hidden="true" role="tooltip" style="--tool-tip-position-top: 48px; --tool-tip-position-left: 1159.9453125px;"><template shadowrootmode="open"><style>
      :host {
        --tooltip-top: var(--tool-tip-position-top, 0);
        --tooltip-left: var(--tool-tip-position-left, 0);
        padding: var(--overlay-paddingBlock-condensed) var(--overlay-padding-condensed) !important;
        font: var(--text-body-shorthand-small);
        color: var(--tooltip-fgColor, var(--fgColor-onEmphasis)) !important;
        text-align: center;
        text-decoration: none;
        text-shadow: none;
        text-transform: none;
        letter-spacing: normal;
        word-wrap: break-word;
        white-space: pre;
        background: var(--tooltip-bgColor, var(--bgColor-emphasis)) !important;
        border-radius: var(--borderRadius-medium);
        border: 0 !important;
        opacity: 0;
        max-width: var(--overlay-width-small);
        word-wrap: break-word;
        white-space: normal;
        width: max-content !important;
        inset: var(--tooltip-top) auto auto var(--tooltip-left) !important;
        overflow: visible !important;
        text-wrap: balance;
      }

      :host(:is(.tooltip-n, .tooltip-nw, .tooltip-ne)) {
        --tooltip-top: calc(var(--tool-tip-position-top, 0) - var(--overlay-offset, 0.25rem));
        --tooltip-left: var(--tool-tip-position-left);
      }

      :host(:is(.tooltip-s, .tooltip-sw, .tooltip-se)) {
        --tooltip-top: calc(var(--tool-tip-position-top, 0) + var(--overlay-offset, 0.25rem));
        --tooltip-left: var(--tool-tip-position-left);
      }

      :host(.tooltip-w) {
        --tooltip-top: var(--tool-tip-position-top);
        --tooltip-left: calc(var(--tool-tip-position-left, 0) - var(--overlay-offset, 0.25rem));
      }

      :host(.tooltip-e) {
        --tooltip-top: var(--tool-tip-position-top);
        --tooltip-left: calc(var(--tool-tip-position-left, 0) + var(--overlay-offset, 0.25rem));
      }

      :host:after{
        position: absolute;
        display: block;
        right: 0;
        left: 0;
        height: var(--overlay-offset, 0.25rem);
        content: "";
      }

      :host(.tooltip-s):after,
      :host(.tooltip-se):after,
      :host(.tooltip-sw):after {
        bottom: 100%
      }

      :host(.tooltip-n):after,
      :host(.tooltip-ne):after,
      :host(.tooltip-nw):after {
        top: 100%;
      }

      @keyframes tooltip-appear {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }

      :host(:popover-open),
      :host(:popover-open):before {
        animation-name: tooltip-appear;
        animation-duration: .1s;
        animation-fill-mode: forwards;
        animation-timing-function: ease-in;
      }

      :host(.\:popover-open) {
        animation-name: tooltip-appear;
        animation-duration: .1s;
        animation-fill-mode: forwards;
        animation-timing-function: ease-in;
      }

      @media (forced-colors: active) {
        :host {
          outline: solid 1px transparent;
        }

        :host:before {
          display: none;
        }
      }
    </style><slot></slot></template>Your issues</tool-tip>

                <a href="https://github.com/pulls" data-analytics-event="{&quot;category&quot;:&quot;Global navigation&quot;,&quot;action&quot;:&quot;PULL_REQUESTS_HEADER&quot;,&quot;label&quot;:null}" id="icon-button-50e27bdd-d53a-4b20-a825-46544402e092" aria-labelledby="tooltip-2a8a3bff-d635-46bb-bf90-bcf5be484161" data-view-component="true" class="Button Button--iconOnly Button--secondary Button--medium AppHeader-button color-fg-muted">  <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-git-pull-request Button-visual">
    <path d="M1.5 3.25a2.25 2.25 0 1 1 3 2.122v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.25 2.25 0 0 1 1.5 3.25Zm5.677-.177L9.573.677A.25.25 0 0 1 10 .854V2.5h1A2.5 2.5 0 0 1 13.5 5v5.628a2.251 2.251 0 1 1-1.5 0V5a1 1 0 0 0-1-1h-1v1.646a.25.25 0 0 1-.427.177L7.177 3.427a.25.25 0 0 1 0-.354ZM3.75 2.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm0 9.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm8.25.75a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Z"></path>
</svg>
</a><tool-tip id="tooltip-2a8a3bff-d635-46bb-bf90-bcf5be484161" for="icon-button-50e27bdd-d53a-4b20-a825-46544402e092" popover="manual" data-direction="s" data-type="label" data-view-component="true" class="position-absolute sr-only" aria-hidden="true" role="tooltip" style="--tool-tip-position-top: 48px; --tool-tip-position-left: 1181.6796875px;"><template shadowrootmode="open"><style>
      :host {
        --tooltip-top: var(--tool-tip-position-top, 0);
        --tooltip-left: var(--tool-tip-position-left, 0);
        padding: var(--overlay-paddingBlock-condensed) var(--overlay-padding-condensed) !important;
        font: var(--text-body-shorthand-small);
        color: var(--tooltip-fgColor, var(--fgColor-onEmphasis)) !important;
        text-align: center;
        text-decoration: none;
        text-shadow: none;
        text-transform: none;
        letter-spacing: normal;
        word-wrap: break-word;
        white-space: pre;
        background: var(--tooltip-bgColor, var(--bgColor-emphasis)) !important;
        border-radius: var(--borderRadius-medium);
        border: 0 !important;
        opacity: 0;
        max-width: var(--overlay-width-small);
        word-wrap: break-word;
        white-space: normal;
        width: max-content !important;
        inset: var(--tooltip-top) auto auto var(--tooltip-left) !important;
        overflow: visible !important;
        text-wrap: balance;
      }

      :host(:is(.tooltip-n, .tooltip-nw, .tooltip-ne)) {
        --tooltip-top: calc(var(--tool-tip-position-top, 0) - var(--overlay-offset, 0.25rem));
        --tooltip-left: var(--tool-tip-position-left);
      }

      :host(:is(.tooltip-s, .tooltip-sw, .tooltip-se)) {
        --tooltip-top: calc(var(--tool-tip-position-top, 0) + var(--overlay-offset, 0.25rem));
        --tooltip-left: var(--tool-tip-position-left);
      }

      :host(.tooltip-w) {
        --tooltip-top: var(--tool-tip-position-top);
        --tooltip-left: calc(var(--tool-tip-position-left, 0) - var(--overlay-offset, 0.25rem));
      }

      :host(.tooltip-e) {
        --tooltip-top: var(--tool-tip-position-top);
        --tooltip-left: calc(var(--tool-tip-position-left, 0) + var(--overlay-offset, 0.25rem));
      }

      :host:after{
        position: absolute;
        display: block;
        right: 0;
        left: 0;
        height: var(--overlay-offset, 0.25rem);
        content: "";
      }

      :host(.tooltip-s):after,
      :host(.tooltip-se):after,
      :host(.tooltip-sw):after {
        bottom: 100%
      }

      :host(.tooltip-n):after,
      :host(.tooltip-ne):after,
      :host(.tooltip-nw):after {
        top: 100%;
      }

      @keyframes tooltip-appear {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }

      :host(:popover-open),
      :host(:popover-open):before {
        animation-name: tooltip-appear;
        animation-duration: .1s;
        animation-fill-mode: forwards;
        animation-timing-function: ease-in;
      }

      :host(.\:popover-open) {
        animation-name: tooltip-appear;
        animation-duration: .1s;
        animation-fill-mode: forwards;
        animation-timing-function: ease-in;
      }

      @media (forced-colors: active) {
        :host {
          outline: solid 1px transparent;
        }

        :host:before {
          display: none;
        }
      }
    </style><slot></slot></template>Your pull requests</tool-tip>

            </div>

              <notification-indicator data-channel="eyJjIjoibm90aWZpY2F0aW9uLWNoYW5nZWQ6MjQzOTM0ODEzIiwidCI6MTc2MzEwNjE5Mn0=--032cc3f95b505d8c9e6a36cfc69f281524c4bfb3ea2e69592d99fcbfaf39d86b" data-indicator-mode="none" data-tooltip-global="You have unread notifications" data-tooltip-unavailable="Notifications are unavailable at the moment." data-tooltip-none="You have no unread notifications" data-header-redesign-enabled="true" data-fetch-indicator-src="/notifications/indicator" data-fetch-indicator-enabled="true" data-view-component="true" class="js-socket-channel" data-fetch-retry-delay-time="500" data-catalyst="">
    <a id="AppHeader-notifications-button" href="https://github.com/notifications" aria-labelledby="notification-indicator-tooltip" data-hotkey="g n" data-target="notification-indicator.link" data-analytics-event="{&quot;category&quot;:&quot;Global navigation&quot;,&quot;action&quot;:&quot;NOTIFICATIONS_HEADER&quot;,&quot;label&quot;:&quot;icon:read&quot;}" data-view-component="true" class="Button Button--iconOnly Button--secondary Button--medium AppHeader-button color-fg-muted">  <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-inbox Button-visual">
    <path d="M2.8 2.06A1.75 1.75 0 0 1 4.41 1h7.18c.7 0 1.333.417 1.61 1.06l2.74 6.395c.04.093.06.194.06.295v4.5A1.75 1.75 0 0 1 14.25 15H1.75A1.75 1.75 0 0 1 0 13.25v-4.5c0-.101.02-.202.06-.295Zm1.61.44a.25.25 0 0 0-.23.152L1.887 8H4.75a.75.75 0 0 1 .6.3L6.625 10h2.75l1.275-1.7a.75.75 0 0 1 .6-.3h2.863L11.82 2.652a.25.25 0 0 0-.23-.152Zm10.09 7h-2.875l-1.275 1.7a.75.75 0 0 1-.6.3h-3.5a.75.75 0 0 1-.6-.3L4.375 9.5H1.5v3.75c0 .138.112.25.25.25h12.5a.25.25 0 0 0 .25-.25Z"></path>
</svg>
</a>

    <tool-tip id="notification-indicator-tooltip" data-target="notification-indicator.tooltip" for="AppHeader-notifications-button" popover="manual" data-direction="s" data-type="label" data-view-component="true" class="position-absolute sr-only" aria-hidden="true" role="tooltip" style="--tool-tip-position-top: 48px; --tool-tip-position-left: 1103.515625px;"><template shadowrootmode="open"><style>
      :host {
        --tooltip-top: var(--tool-tip-position-top, 0);
        --tooltip-left: var(--tool-tip-position-left, 0);
        padding: var(--overlay-paddingBlock-condensed) var(--overlay-padding-condensed) !important;
        font: var(--text-body-shorthand-small);
        color: var(--tooltip-fgColor, var(--fgColor-onEmphasis)) !important;
        text-align: center;
        text-decoration: none;
        text-shadow: none;
        text-transform: none;
        letter-spacing: normal;
        word-wrap: break-word;
        white-space: pre;
        background: var(--tooltip-bgColor, var(--bgColor-emphasis)) !important;
        border-radius: var(--borderRadius-medium);
        border: 0 !important;
        opacity: 0;
        max-width: var(--overlay-width-small);
        word-wrap: break-word;
        white-space: normal;
        width: max-content !important;
        inset: var(--tooltip-top) auto auto var(--tooltip-left) !important;
        overflow: visible !important;
        text-wrap: balance;
      }

      :host(:is(.tooltip-n, .tooltip-nw, .tooltip-ne)) {
        --tooltip-top: calc(var(--tool-tip-position-top, 0) - var(--overlay-offset, 0.25rem));
        --tooltip-left: var(--tool-tip-position-left);
      }

      :host(:is(.tooltip-s, .tooltip-sw, .tooltip-se)) {
        --tooltip-top: calc(var(--tool-tip-position-top, 0) + var(--overlay-offset, 0.25rem));
        --tooltip-left: var(--tool-tip-position-left);
      }

      :host(.tooltip-w) {
        --tooltip-top: var(--tool-tip-position-top);
        --tooltip-left: calc(var(--tool-tip-position-left, 0) - var(--overlay-offset, 0.25rem));
      }

      :host(.tooltip-e) {
        --tooltip-top: var(--tool-tip-position-top);
        --tooltip-left: calc(var(--tool-tip-position-left, 0) + var(--overlay-offset, 0.25rem));
      }

      :host:after{
        position: absolute;
        display: block;
        right: 0;
        left: 0;
        height: var(--overlay-offset, 0.25rem);
        content: "";
      }

      :host(.tooltip-s):after,
      :host(.tooltip-se):after,
      :host(.tooltip-sw):after {
        bottom: 100%
      }

      :host(.tooltip-n):after,
      :host(.tooltip-ne):after,
      :host(.tooltip-nw):after {
        top: 100%;
      }

      @keyframes tooltip-appear {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }

      :host(:popover-open),
      :host(:popover-open):before {
        animation-name: tooltip-appear;
        animation-duration: .1s;
        animation-fill-mode: forwards;
        animation-timing-function: ease-in;
      }

      :host(.\:popover-open) {
        animation-name: tooltip-appear;
        animation-duration: .1s;
        animation-fill-mode: forwards;
        animation-timing-function: ease-in;
      }

      @media (forced-colors: active) {
        :host {
          outline: solid 1px transparent;
        }

        :host:before {
          display: none;
        }
      }
    </style><slot></slot></template>You have no unread notifications</tool-tip>
</notification-indicator>

            <div class="AppHeader-user">
              <deferred-side-panel data-url="/_side-panels/user?repository_id=1095346741" data-catalyst="">
  <include-fragment data-target="deferred-side-panel.fragment" data-nonce="v2:90e63ff4-0dd2-7dd4-23fd-98aad5d9e8c7" data-view-component="true"><template shadowrootmode="open"><style>:host {display: block;}</style><slot></slot></template>
  
    <react-partial-anchor data-catalyst="">
  <button data-target="react-partial-anchor.anchor" data-login="lizamiebenzal79-gif" aria-label="Open user navigation menu" type="button" data-view-component="true" class="Button--invisible Button--medium Button Button--invisible-noVisuals color-bg-transparent p-0" aria-expanded="false" aria-haspopup="true">  <span class="Button-content">
    <span class="Button-label"><img src="./script_files/243934813" alt="" size="32" height="32" width="32" data-view-component="true" class="avatar circle"></span>
  </span>
</button>
  

    <link crossorigin="anonymous" media="all" rel="stylesheet" href="./script_files/primer-react.2ed7297523f7a189873b.module.css">
<link crossorigin="anonymous" media="all" rel="stylesheet" href="./script_files/global-user-nav-drawer.582f4940b1d8fea384b9.module.css">

<react-partial partial-name="global-user-nav-drawer" data-ssr="false" data-attempted-ssr="false" data-react-profiling="false" data-catalyst="" class="loaded">
  
  <script type="application/json" data-target="react-partial.embeddedData">{"props":{"owner":{"login":"lizamiebenzal79-gif","name":null,"avatarUrl":"https://avatars.githubusercontent.com/u/243934813?v=4"},"drawerId":"global-user-nav-drawer","lazyLoadItemDataFetchUrl":"/_side-panels/user.json","canAddAccount":true,"addAccountPath":"/login?add_account=1\u0026return_to=https%3A%2F%2Fgithub.com%2Fkarl-sketch%2FDAP%2Fblob%2Fmain%2Findex.html","switchAccountPath":"/switch_account","loginAccountPath":"/login?add_account=1","projectsPath":"/lizamiebenzal79-gif?tab=projects","gistsUrl":"https://gist.github.com/mine","docsUrl":"https://docs.github.com","yourEnterpriseUrl":null,"enterpriseSettingsUrl":null,"supportUrl":"https://support.github.com","showAccountSwitcher":true,"showCopilot":true,"showEnterprises":true,"showEnterprise":false,"showGists":true,"showOrganizations":true,"showSponsors":true,"showUpgrade":true,"showFeaturesPreviews":true,"showEnterpriseSettings":false}}</script>
  <div data-target="react-partial.reactRoot"><script type="application/json" id="__PRIMER_DATA_:r2c:__">{"resolvedServerColorMode":"day"}</script></div>
</react-partial>


  </react-partial-anchor>


  <div data-show-on-forbidden-error="" hidden="">
    <div class="Box">
  <div class="blankslate-container">
    <div data-view-component="true" class="blankslate blankslate-spacious color-bg-default rounded-2">
      

      <h3 data-view-component="true" class="blankslate-heading">        Uh oh!
</h3>
      <p data-view-component="true">        </p><p class="color-fg-muted my-2 mb-2 ws-normal">There was an error while loading. <a class="Link--inTextBlock" data-turbo="false" href="https://github.com/karl-sketch/DAP/blob/main/script.js" aria-label="Please reload this page">Please reload this page</a>.</p>
<p></p>

</div>  </div>
</div>  </div>
</include-fragment></deferred-side-panel>
            </div>

            <div class="position-absolute mt-2">
                
<site-header-logged-in-user-menu data-catalyst="">

</site-header-logged-in-user-menu>

            </div>
          </div>
        </div>


        
            <div class="AppHeader-localBar">
              <nav data-pjax="#js-repo-pjax-container" aria-label="Repository" data-view-component="true" class="js-repo-nav js-sidenav-container-pjax js-responsive-underlinenav overflow-hidden UnderlineNav">

  <ul data-view-component="true" class="UnderlineNav-body list-style-none">
      <li data-view-component="true" class="d-inline-flex">
  <a id="code-tab" href="https://github.com/karl-sketch/DAP" data-tab-item="i0code-tab" data-selected-links="repo_source repo_downloads repo_commits repo_releases repo_tags repo_branches repo_packages repo_deployments repo_attestations /karl-sketch/DAP" data-pjax="#repo-content-pjax-container" data-turbo-frame="repo-content-turbo-frame" data-hotkey="g c" data-analytics-event="{&quot;category&quot;:&quot;Underline navbar&quot;,&quot;action&quot;:&quot;Click tab&quot;,&quot;label&quot;:&quot;Code&quot;,&quot;target&quot;:&quot;UNDERLINE_NAV.TAB&quot;}" data-view-component="true" class="UnderlineNav-item no-wrap js-responsive-underlinenav-item js-selected-navigation-item selected" aria-current="page">
    
              <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-code UnderlineNav-octicon d-none d-sm-inline">
    <path d="m11.28 3.22 4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.749.749 0 0 1-1.275-.326.749.749 0 0 1 .215-.734L13.94 8l-3.72-3.72a.749.749 0 0 1 .326-1.275.749.749 0 0 1 .734.215Zm-6.56 0a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042L2.06 8l3.72 3.72a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215L.47 8.53a.75.75 0 0 1 0-1.06Z"></path>
</svg>
        <span data-content="Code">Code</span>
          <span id="code-repo-tab-count" data-pjax-replace="" data-turbo-replace="" title="Not available" data-view-component="true" class="Counter"></span>


    
</a></li>
      <li data-view-component="true" class="d-inline-flex">
  <a id="issues-tab" href="https://github.com/karl-sketch/DAP/issues" data-tab-item="i1issues-tab" data-selected-links="repo_issues repo_labels repo_milestones /karl-sketch/DAP/issues" data-pjax="#repo-content-pjax-container" data-turbo-frame="repo-content-turbo-frame" data-hotkey="g i" data-analytics-event="{&quot;category&quot;:&quot;Underline navbar&quot;,&quot;action&quot;:&quot;Click tab&quot;,&quot;label&quot;:&quot;Issues&quot;,&quot;target&quot;:&quot;UNDERLINE_NAV.TAB&quot;}" data-view-component="true" class="UnderlineNav-item no-wrap js-responsive-underlinenav-item js-selected-navigation-item">
    
              <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-issue-opened UnderlineNav-octicon d-none d-sm-inline">
    <path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"></path><path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Z"></path>
</svg>
        <span data-content="Issues">Issues</span>
          <span id="issues-repo-tab-count" data-pjax-replace="" data-turbo-replace="" title="0" hidden="hidden" data-view-component="true" class="Counter">0</span>


    
</a></li>
      <li data-view-component="true" class="d-inline-flex">
  <a id="pull-requests-tab" href="https://github.com/karl-sketch/DAP/pulls" data-tab-item="i2pull-requests-tab" data-selected-links="repo_pulls checks /karl-sketch/DAP/pulls" data-pjax="#repo-content-pjax-container" data-turbo-frame="repo-content-turbo-frame" data-hotkey="g p" data-analytics-event="{&quot;category&quot;:&quot;Underline navbar&quot;,&quot;action&quot;:&quot;Click tab&quot;,&quot;label&quot;:&quot;Pull requests&quot;,&quot;target&quot;:&quot;UNDERLINE_NAV.TAB&quot;}" data-view-component="true" class="UnderlineNav-item no-wrap js-responsive-underlinenav-item js-selected-navigation-item">
    
              <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-git-pull-request UnderlineNav-octicon d-none d-sm-inline">
    <path d="M1.5 3.25a2.25 2.25 0 1 1 3 2.122v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.25 2.25 0 0 1 1.5 3.25Zm5.677-.177L9.573.677A.25.25 0 0 1 10 .854V2.5h1A2.5 2.5 0 0 1 13.5 5v5.628a2.251 2.251 0 1 1-1.5 0V5a1 1 0 0 0-1-1h-1v1.646a.25.25 0 0 1-.427.177L7.177 3.427a.25.25 0 0 1 0-.354ZM3.75 2.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm0 9.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm8.25.75a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Z"></path>
</svg>
        <span data-content="Pull requests">Pull requests</span>
          <span id="pull-requests-repo-tab-count" data-pjax-replace="" data-turbo-replace="" title="0" hidden="hidden" data-view-component="true" class="Counter">0</span>


    
</a></li>
      <li data-view-component="true" class="d-inline-flex">
  <a id="actions-tab" href="https://github.com/karl-sketch/DAP/actions" data-tab-item="i3actions-tab" data-selected-links="repo_actions /karl-sketch/DAP/actions" data-pjax="#repo-content-pjax-container" data-turbo-frame="repo-content-turbo-frame" data-hotkey="g a" data-analytics-event="{&quot;category&quot;:&quot;Underline navbar&quot;,&quot;action&quot;:&quot;Click tab&quot;,&quot;label&quot;:&quot;Actions&quot;,&quot;target&quot;:&quot;UNDERLINE_NAV.TAB&quot;}" data-view-component="true" class="UnderlineNav-item no-wrap js-responsive-underlinenav-item js-selected-navigation-item">
    
              <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-play UnderlineNav-octicon d-none d-sm-inline">
    <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Zm4.879-2.773 4.264 2.559a.25.25 0 0 1 0 .428l-4.264 2.559A.25.25 0 0 1 6 10.559V5.442a.25.25 0 0 1 .379-.215Z"></path>
</svg>
        <span data-content="Actions">Actions</span>
          <span id="actions-repo-tab-count" data-pjax-replace="" data-turbo-replace="" title="Not available" data-view-component="true" class="Counter"></span>


    
</a></li>
      <li data-view-component="true" class="d-inline-flex">
  <a id="projects-tab" href="https://github.com/karl-sketch/DAP/projects" data-tab-item="i4projects-tab" data-selected-links="repo_projects new_repo_project repo_project /karl-sketch/DAP/projects" data-pjax="#repo-content-pjax-container" data-turbo-frame="repo-content-turbo-frame" data-hotkey="g b" data-analytics-event="{&quot;category&quot;:&quot;Underline navbar&quot;,&quot;action&quot;:&quot;Click tab&quot;,&quot;label&quot;:&quot;Projects&quot;,&quot;target&quot;:&quot;UNDERLINE_NAV.TAB&quot;}" data-view-component="true" class="UnderlineNav-item no-wrap js-responsive-underlinenav-item js-selected-navigation-item">
    
              <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-table UnderlineNav-octicon d-none d-sm-inline">
    <path d="M0 1.75C0 .784.784 0 1.75 0h12.5C15.216 0 16 .784 16 1.75v12.5A1.75 1.75 0 0 1 14.25 16H1.75A1.75 1.75 0 0 1 0 14.25ZM6.5 6.5v8h7.75a.25.25 0 0 0 .25-.25V6.5Zm8-1.5V1.75a.25.25 0 0 0-.25-.25H6.5V5Zm-13 1.5v7.75c0 .138.112.25.25.25H5v-8ZM5 5V1.5H1.75a.25.25 0 0 0-.25.25V5Z"></path>
</svg>
        <span data-content="Projects">Projects</span>
          <span id="projects-repo-tab-count" data-pjax-replace="" data-turbo-replace="" title="0" hidden="hidden" data-view-component="true" class="Counter">0</span>


    
</a></li>
      <li data-view-component="true" class="d-inline-flex">
  <a id="security-tab" href="https://github.com/karl-sketch/DAP/security" data-tab-item="i5security-tab" data-selected-links="security overview alerts policy token_scanning code_scanning /karl-sketch/DAP/security" data-pjax="#repo-content-pjax-container" data-turbo-frame="repo-content-turbo-frame" data-hotkey="g s" data-analytics-event="{&quot;category&quot;:&quot;Underline navbar&quot;,&quot;action&quot;:&quot;Click tab&quot;,&quot;label&quot;:&quot;Security&quot;,&quot;target&quot;:&quot;UNDERLINE_NAV.TAB&quot;}" data-view-component="true" class="UnderlineNav-item no-wrap js-responsive-underlinenav-item js-selected-navigation-item">
    
              <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-shield UnderlineNav-octicon d-none d-sm-inline">
    <path d="M7.467.133a1.748 1.748 0 0 1 1.066 0l5.25 1.68A1.75 1.75 0 0 1 15 3.48V7c0 1.566-.32 3.182-1.303 4.682-.983 1.498-2.585 2.813-5.032 3.855a1.697 1.697 0 0 1-1.33 0c-2.447-1.042-4.049-2.357-5.032-3.855C1.32 10.182 1 8.566 1 7V3.48a1.75 1.75 0 0 1 1.217-1.667Zm.61 1.429a.25.25 0 0 0-.153 0l-5.25 1.68a.25.25 0 0 0-.174.238V7c0 1.358.275 2.666 1.057 3.86.784 1.194 2.121 2.34 4.366 3.297a.196.196 0 0 0 .154 0c2.245-.956 3.582-2.104 4.366-3.298C13.225 9.666 13.5 8.36 13.5 7V3.48a.251.251 0 0 0-.174-.237l-5.25-1.68ZM8.75 4.75v3a.75.75 0 0 1-1.5 0v-3a.75.75 0 0 1 1.5 0ZM9 10.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z"></path>
</svg>
        <span data-content="Security">Security</span>
          </a><div data-show-on-forbidden-error="" hidden=""><a id="security-tab" href="https://github.com/karl-sketch/DAP/security" data-tab-item="i5security-tab" data-selected-links="security overview alerts policy token_scanning code_scanning /karl-sketch/DAP/security" data-pjax="#repo-content-pjax-container" data-turbo-frame="repo-content-turbo-frame" data-hotkey="g s" data-analytics-event="{&quot;category&quot;:&quot;Underline navbar&quot;,&quot;action&quot;:&quot;Click tab&quot;,&quot;label&quot;:&quot;Security&quot;,&quot;target&quot;:&quot;UNDERLINE_NAV.TAB&quot;}" data-view-component="true" class="UnderlineNav-item no-wrap js-responsive-underlinenav-item js-selected-navigation-item">
    </a><div class="Box"><a id="security-tab" href="https://github.com/karl-sketch/DAP/security" data-tab-item="i5security-tab" data-selected-links="security overview alerts policy token_scanning code_scanning /karl-sketch/DAP/security" data-pjax="#repo-content-pjax-container" data-turbo-frame="repo-content-turbo-frame" data-hotkey="g s" data-analytics-event="{&quot;category&quot;:&quot;Underline navbar&quot;,&quot;action&quot;:&quot;Click tab&quot;,&quot;label&quot;:&quot;Security&quot;,&quot;target&quot;:&quot;UNDERLINE_NAV.TAB&quot;}" data-view-component="true" class="UnderlineNav-item no-wrap js-responsive-underlinenav-item js-selected-navigation-item">
  </a><div class="blankslate-container"><a id="security-tab" href="https://github.com/karl-sketch/DAP/security" data-tab-item="i5security-tab" data-selected-links="security overview alerts policy token_scanning code_scanning /karl-sketch/DAP/security" data-pjax="#repo-content-pjax-container" data-turbo-frame="repo-content-turbo-frame" data-hotkey="g s" data-analytics-event="{&quot;category&quot;:&quot;Underline navbar&quot;,&quot;action&quot;:&quot;Click tab&quot;,&quot;label&quot;:&quot;Security&quot;,&quot;target&quot;:&quot;UNDERLINE_NAV.TAB&quot;}" data-view-component="true" class="UnderlineNav-item no-wrap js-responsive-underlinenav-item js-selected-navigation-item">
    </a><div data-view-component="true" class="blankslate blankslate-spacious color-bg-default rounded-2"><a id="security-tab" href="https://github.com/karl-sketch/DAP/security" data-tab-item="i5security-tab" data-selected-links="security overview alerts policy token_scanning code_scanning /karl-sketch/DAP/security" data-pjax="#repo-content-pjax-container" data-turbo-frame="repo-content-turbo-frame" data-hotkey="g s" data-analytics-event="{&quot;category&quot;:&quot;Underline navbar&quot;,&quot;action&quot;:&quot;Click tab&quot;,&quot;label&quot;:&quot;Security&quot;,&quot;target&quot;:&quot;UNDERLINE_NAV.TAB&quot;}" data-view-component="true" class="UnderlineNav-item no-wrap js-responsive-underlinenav-item js-selected-navigation-item">
      

      <h3 data-view-component="true" class="blankslate-heading">        Uh oh!
</h3>
      <p data-view-component="true">        </p></a><p class="color-fg-muted my-2 mb-2 ws-normal"><a id="security-tab" href="https://github.com/karl-sketch/DAP/security" data-tab-item="i5security-tab" data-selected-links="security overview alerts policy token_scanning code_scanning /karl-sketch/DAP/security" data-pjax="#repo-content-pjax-container" data-turbo-frame="repo-content-turbo-frame" data-hotkey="g s" data-analytics-event="{&quot;category&quot;:&quot;Underline navbar&quot;,&quot;action&quot;:&quot;Click tab&quot;,&quot;label&quot;:&quot;Security&quot;,&quot;target&quot;:&quot;UNDERLINE_NAV.TAB&quot;}" data-view-component="true" class="UnderlineNav-item no-wrap js-responsive-underlinenav-item js-selected-navigation-item">There was an error while loading. </a><a class="Link--inTextBlock" data-turbo="false" href="https://github.com/karl-sketch/DAP/blob/main/script.js" aria-label="Please reload this page">Please reload this page</a>.</p>
<p></p>

</div>  </div>
</div>  </div>


    
</li>
      <li data-view-component="true" class="d-inline-flex">
  <a id="insights-tab" href="https://github.com/karl-sketch/DAP/pulse" data-tab-item="i6insights-tab" data-selected-links="repo_graphs repo_contributors dependency_graph dependabot_updates pulse people community /karl-sketch/DAP/pulse" data-pjax="#repo-content-pjax-container" data-turbo-frame="repo-content-turbo-frame" data-analytics-event="{&quot;category&quot;:&quot;Underline navbar&quot;,&quot;action&quot;:&quot;Click tab&quot;,&quot;label&quot;:&quot;Insights&quot;,&quot;target&quot;:&quot;UNDERLINE_NAV.TAB&quot;}" data-view-component="true" class="UnderlineNav-item no-wrap js-responsive-underlinenav-item js-selected-navigation-item">
    
              <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-graph UnderlineNav-octicon d-none d-sm-inline">
    <path d="M1.5 1.75V13.5h13.75a.75.75 0 0 1 0 1.5H.75a.75.75 0 0 1-.75-.75V1.75a.75.75 0 0 1 1.5 0Zm14.28 2.53-5.25 5.25a.75.75 0 0 1-1.06 0L7 7.06 4.28 9.78a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042l3.25-3.25a.75.75 0 0 1 1.06 0L10 7.94l4.72-4.72a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042Z"></path>
</svg>
        <span data-content="Insights">Insights</span>
          <span id="insights-repo-tab-count" data-pjax-replace="" data-turbo-replace="" title="Not available" data-view-component="true" class="Counter"></span>


    
</a></li>
</ul>
    <div style="visibility:hidden;" data-view-component="true" class="UnderlineNav-actions js-responsive-underlinenav-overflow position-absolute pr-3 pr-md-4 pr-lg-5 right-0">      <action-menu data-select-variant="none" data-view-component="true" data-catalyst="" data-ready="true">
  <focus-group direction="vertical" mnemonics="" retain="">
    <button id="action-menu-5f297278-3516-4323-b1e3-0fe9047498cd-button" popovertarget="action-menu-5f297278-3516-4323-b1e3-0fe9047498cd-overlay" aria-controls="action-menu-5f297278-3516-4323-b1e3-0fe9047498cd-list" aria-haspopup="true" aria-labelledby="tooltip-72090434-73c1-4980-bbd2-be59df0a4f6f" type="button" data-view-component="true" class="Button Button--iconOnly Button--secondary Button--medium UnderlineNav-item">  <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-kebab-horizontal Button-visual">
    <path d="M8 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM1.5 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm13 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"></path>
</svg>
</button><tool-tip id="tooltip-72090434-73c1-4980-bbd2-be59df0a4f6f" for="action-menu-5f297278-3516-4323-b1e3-0fe9047498cd-button" popover="manual" data-direction="s" data-type="label" data-view-component="true" class="sr-only position-absolute" aria-hidden="true" role="tooltip"><template shadowrootmode="open"><style>
      :host {
        --tooltip-top: var(--tool-tip-position-top, 0);
        --tooltip-left: var(--tool-tip-position-left, 0);
        padding: var(--overlay-paddingBlock-condensed) var(--overlay-padding-condensed) !important;
        font: var(--text-body-shorthand-small);
        color: var(--tooltip-fgColor, var(--fgColor-onEmphasis)) !important;
        text-align: center;
        text-decoration: none;
        text-shadow: none;
        text-transform: none;
        letter-spacing: normal;
        word-wrap: break-word;
        white-space: pre;
        background: var(--tooltip-bgColor, var(--bgColor-emphasis)) !important;
        border-radius: var(--borderRadius-medium);
        border: 0 !important;
        opacity: 0;
        max-width: var(--overlay-width-small);
        word-wrap: break-word;
        white-space: normal;
        width: max-content !important;
        inset: var(--tooltip-top) auto auto var(--tooltip-left) !important;
        overflow: visible !important;
        text-wrap: balance;
      }

      :host(:is(.tooltip-n, .tooltip-nw, .tooltip-ne)) {
        --tooltip-top: calc(var(--tool-tip-position-top, 0) - var(--overlay-offset, 0.25rem));
        --tooltip-left: var(--tool-tip-position-left);
      }

      :host(:is(.tooltip-s, .tooltip-sw, .tooltip-se)) {
        --tooltip-top: calc(var(--tool-tip-position-top, 0) + var(--overlay-offset, 0.25rem));
        --tooltip-left: var(--tool-tip-position-left);
      }

      :host(.tooltip-w) {
        --tooltip-top: var(--tool-tip-position-top);
        --tooltip-left: calc(var(--tool-tip-position-left, 0) - var(--overlay-offset, 0.25rem));
      }

      :host(.tooltip-e) {
        --tooltip-top: var(--tool-tip-position-top);
        --tooltip-left: calc(var(--tool-tip-position-left, 0) + var(--overlay-offset, 0.25rem));
      }

      :host:after{
        position: absolute;
        display: block;
        right: 0;
        left: 0;
        height: var(--overlay-offset, 0.25rem);
        content: "";
      }

      :host(.tooltip-s):after,
      :host(.tooltip-se):after,
      :host(.tooltip-sw):after {
        bottom: 100%
      }

      :host(.tooltip-n):after,
      :host(.tooltip-ne):after,
      :host(.tooltip-nw):after {
        top: 100%;
      }

      @keyframes tooltip-appear {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }

      :host(:popover-open),
      :host(:popover-open):before {
        animation-name: tooltip-appear;
        animation-duration: .1s;
        animation-fill-mode: forwards;
        animation-timing-function: ease-in;
      }

      :host(.\:popover-open) {
        animation-name: tooltip-appear;
        animation-duration: .1s;
        animation-fill-mode: forwards;
        animation-timing-function: ease-in;
      }

      @media (forced-colors: active) {
        :host {
          outline: solid 1px transparent;
        }

        :host:before {
          display: none;
        }
      }
    </style><slot></slot></template>Additional navigation options</tool-tip>


<anchored-position data-target="action-menu.overlay" id="action-menu-5f297278-3516-4323-b1e3-0fe9047498cd-overlay" anchor="action-menu-5f297278-3516-4323-b1e3-0fe9047498cd-button" align="start" side="outside-bottom" anchor-offset="normal" popover="auto" data-view-component="true" style="inset: 36px auto auto 0px;">
  <div data-view-component="true" class="Overlay Overlay--size-auto">
    
      <div data-view-component="true" class="Overlay-body Overlay-body--paddingNone">          <action-list data-catalyst="">
  <div data-view-component="true">
    <ul aria-labelledby="action-menu-5f297278-3516-4323-b1e3-0fe9047498cd-button" id="action-menu-5f297278-3516-4323-b1e3-0fe9047498cd-list" role="menu" data-view-component="true" class="ActionListWrap--inset ActionListWrap">
        <li hidden="" data-menu-item="i0code-tab" data-targets="action-list.items" role="none" data-view-component="true" class="ActionListItem">
    
    
    <a tabindex="-1" id="item-13871289-12e7-4cee-9ed1-58bb692ea744" href="https://github.com/karl-sketch/DAP" role="menuitem" data-view-component="true" class="ActionListContent ActionListContent--visual16">
        <span class="ActionListItem-visual ActionListItem-visual--leading">
          <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-code">
    <path d="m11.28 3.22 4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.749.749 0 0 1-1.275-.326.749.749 0 0 1 .215-.734L13.94 8l-3.72-3.72a.749.749 0 0 1 .326-1.275.749.749 0 0 1 .734.215Zm-6.56 0a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042L2.06 8l3.72 3.72a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215L.47 8.53a.75.75 0 0 1 0-1.06Z"></path>
</svg>
        </span>
      
        <span data-view-component="true" class="ActionListItem-label">
          Code
</span>      
</a>
  
</li>
        <li hidden="" data-menu-item="i1issues-tab" data-targets="action-list.items" role="none" data-view-component="true" class="ActionListItem">
    
    
    <a tabindex="-1" id="item-bed26dad-f74d-4a8a-b49a-437524345673" href="https://github.com/karl-sketch/DAP/issues" role="menuitem" data-view-component="true" class="ActionListContent ActionListContent--visual16">
        <span class="ActionListItem-visual ActionListItem-visual--leading">
          <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-issue-opened">
    <path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"></path><path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Z"></path>
</svg>
        </span>
      
        <span data-view-component="true" class="ActionListItem-label">
          Issues
</span>      
</a>
  
</li>
        <li hidden="" data-menu-item="i2pull-requests-tab" data-targets="action-list.items" role="none" data-view-component="true" class="ActionListItem">
    
    
    <a tabindex="-1" id="item-3893fee6-88a6-4ec1-8cd1-0c684b21a75e" href="https://github.com/karl-sketch/DAP/pulls" role="menuitem" data-view-component="true" class="ActionListContent ActionListContent--visual16">
        <span class="ActionListItem-visual ActionListItem-visual--leading">
          <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-git-pull-request">
    <path d="M1.5 3.25a2.25 2.25 0 1 1 3 2.122v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.25 2.25 0 0 1 1.5 3.25Zm5.677-.177L9.573.677A.25.25 0 0 1 10 .854V2.5h1A2.5 2.5 0 0 1 13.5 5v5.628a2.251 2.251 0 1 1-1.5 0V5a1 1 0 0 0-1-1h-1v1.646a.25.25 0 0 1-.427.177L7.177 3.427a.25.25 0 0 1 0-.354ZM3.75 2.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm0 9.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm8.25.75a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Z"></path>
</svg>
        </span>
      
        <span data-view-component="true" class="ActionListItem-label">
          Pull requests
</span>      
</a>
  
</li>
        <li hidden="" data-menu-item="i3actions-tab" data-targets="action-list.items" role="none" data-view-component="true" class="ActionListItem">
    
    
    <a tabindex="-1" id="item-a471df16-e541-4d8b-bcb0-0d2323604be4" href="https://github.com/karl-sketch/DAP/actions" role="menuitem" data-view-component="true" class="ActionListContent ActionListContent--visual16">
        <span class="ActionListItem-visual ActionListItem-visual--leading">
          <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-play">
    <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Zm4.879-2.773 4.264 2.559a.25.25 0 0 1 0 .428l-4.264 2.559A.25.25 0 0 1 6 10.559V5.442a.25.25 0 0 1 .379-.215Z"></path>
</svg>
        </span>
      
        <span data-view-component="true" class="ActionListItem-label">
          Actions
</span>      
</a>
  
</li>
        <li hidden="" data-menu-item="i4projects-tab" data-targets="action-list.items" role="none" data-view-component="true" class="ActionListItem">
    
    
    <a tabindex="-1" id="item-d1ee34f8-4152-4e36-a53e-093ed0fd0ac1" href="https://github.com/karl-sketch/DAP/projects" role="menuitem" data-view-component="true" class="ActionListContent ActionListContent--visual16">
        <span class="ActionListItem-visual ActionListItem-visual--leading">
          <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-table">
    <path d="M0 1.75C0 .784.784 0 1.75 0h12.5C15.216 0 16 .784 16 1.75v12.5A1.75 1.75 0 0 1 14.25 16H1.75A1.75 1.75 0 0 1 0 14.25ZM6.5 6.5v8h7.75a.25.25 0 0 0 .25-.25V6.5Zm8-1.5V1.75a.25.25 0 0 0-.25-.25H6.5V5Zm-13 1.5v7.75c0 .138.112.25.25.25H5v-8ZM5 5V1.5H1.75a.25.25 0 0 0-.25.25V5Z"></path>
</svg>
        </span>
      
        <span data-view-component="true" class="ActionListItem-label">
          Projects
</span>      
</a>
  
</li>
        <li hidden="" data-menu-item="i5security-tab" data-targets="action-list.items" role="none" data-view-component="true" class="ActionListItem">
    
    
    <a tabindex="-1" id="item-ff31de08-d483-4eca-8f0f-c21c695af02e" href="https://github.com/karl-sketch/DAP/security" role="menuitem" data-view-component="true" class="ActionListContent ActionListContent--visual16">
        <span class="ActionListItem-visual ActionListItem-visual--leading">
          <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-shield">
    <path d="M7.467.133a1.748 1.748 0 0 1 1.066 0l5.25 1.68A1.75 1.75 0 0 1 15 3.48V7c0 1.566-.32 3.182-1.303 4.682-.983 1.498-2.585 2.813-5.032 3.855a1.697 1.697 0 0 1-1.33 0c-2.447-1.042-4.049-2.357-5.032-3.855C1.32 10.182 1 8.566 1 7V3.48a1.75 1.75 0 0 1 1.217-1.667Zm.61 1.429a.25.25 0 0 0-.153 0l-5.25 1.68a.25.25 0 0 0-.174.238V7c0 1.358.275 2.666 1.057 3.86.784 1.194 2.121 2.34 4.366 3.297a.196.196 0 0 0 .154 0c2.245-.956 3.582-2.104 4.366-3.298C13.225 9.666 13.5 8.36 13.5 7V3.48a.251.251 0 0 0-.174-.237l-5.25-1.68ZM8.75 4.75v3a.75.75 0 0 1-1.5 0v-3a.75.75 0 0 1 1.5 0ZM9 10.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z"></path>
</svg>
        </span>
      
        <span data-view-component="true" class="ActionListItem-label">
          Security
</span>      
</a>
  
</li>
        <li hidden="" data-menu-item="i6insights-tab" data-targets="action-list.items" role="none" data-view-component="true" class="ActionListItem">
    
    
    <a tabindex="-1" id="item-b69ea620-4814-42b6-9700-0c19f0040bfd" href="https://github.com/karl-sketch/DAP/pulse" role="menuitem" data-view-component="true" class="ActionListContent ActionListContent--visual16">
        <span class="ActionListItem-visual ActionListItem-visual--leading">
          <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-graph">
    <path d="M1.5 1.75V13.5h13.75a.75.75 0 0 1 0 1.5H.75a.75.75 0 0 1-.75-.75V1.75a.75.75 0 0 1 1.5 0Zm14.28 2.53-5.25 5.25a.75.75 0 0 1-1.06 0L7 7.06 4.28 9.78a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042l3.25-3.25a.75.75 0 0 1 1.06 0L10 7.94l4.72-4.72a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042Z"></path>
</svg>
        </span>
      
        <span data-view-component="true" class="ActionListItem-label">
          Insights
</span>      
</a>
  
</li>
</ul>    
</div></action-list>


</div>
      
</div></anchored-position>  </focus-group>
</action-menu></div>
</nav>
              
            </div>
    </header>


      <div hidden="hidden" data-view-component="true" class="js-stale-session-flash stale-session-flash flash flash-warn flash-full">
  
        <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-alert">
    <path d="M6.457 1.047c.659-1.234 2.427-1.234 3.086 0l6.082 11.378A1.75 1.75 0 0 1 14.082 15H1.918a1.75 1.75 0 0 1-1.543-2.575Zm1.763.707a.25.25 0 0 0-.44 0L1.698 13.132a.25.25 0 0 0 .22.368h12.164a.25.25 0 0 0 .22-.368Zm.53 3.996v2.5a.75.75 0 0 1-1.5 0v-2.5a.75.75 0 0 1 1.5 0ZM9 11a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z"></path>
</svg>
        <span class="js-stale-session-flash-signed-in" hidden="">You signed in with another tab or window. <a class="Link--inTextBlock" href="https://github.com/karl-sketch/DAP/blob/main/script.js">Reload</a> to refresh your session.</span>
        <span class="js-stale-session-flash-signed-out" hidden="">You signed out in another tab or window. <a class="Link--inTextBlock" href="https://github.com/karl-sketch/DAP/blob/main/script.js">Reload</a> to refresh your session.</span>
        <span class="js-stale-session-flash-switched" hidden="">You switched accounts on another tab or window. <a class="Link--inTextBlock" href="https://github.com/karl-sketch/DAP/blob/main/script.js">Reload</a> to refresh your session.</span>

    <button id="icon-button-be57c202-5082-4db9-b4df-fdab039c47a5" aria-labelledby="tooltip-eb8fe29b-0bac-4d3e-b128-978838d5f203" type="button" data-view-component="true" class="Button Button--iconOnly Button--invisible Button--medium flash-close js-flash-close">  <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-x Button-visual">
    <path d="M3.72 3.72a.75.75 0 0 1 1.06 0L8 6.94l3.22-3.22a.749.749 0 0 1 1.275.326.749.749 0 0 1-.215.734L9.06 8l3.22 3.22a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215L8 9.06l-3.22 3.22a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042L6.94 8 3.72 4.78a.75.75 0 0 1 0-1.06Z"></path>
</svg>
</button><tool-tip id="tooltip-eb8fe29b-0bac-4d3e-b128-978838d5f203" for="icon-button-be57c202-5082-4db9-b4df-fdab039c47a5" popover="manual" data-direction="s" data-type="label" data-view-component="true" class="sr-only position-absolute" aria-hidden="true" role="tooltip"><template shadowrootmode="open"><style>
      :host {
        --tooltip-top: var(--tool-tip-position-top, 0);
        --tooltip-left: var(--tool-tip-position-left, 0);
        padding: var(--overlay-paddingBlock-condensed) var(--overlay-padding-condensed) !important;
        font: var(--text-body-shorthand-small);
        color: var(--tooltip-fgColor, var(--fgColor-onEmphasis)) !important;
        text-align: center;
        text-decoration: none;
        text-shadow: none;
        text-transform: none;
        letter-spacing: normal;
        word-wrap: break-word;
        white-space: pre;
        background: var(--tooltip-bgColor, var(--bgColor-emphasis)) !important;
        border-radius: var(--borderRadius-medium);
        border: 0 !important;
        opacity: 0;
        max-width: var(--overlay-width-small);
        word-wrap: break-word;
        white-space: normal;
        width: max-content !important;
        inset: var(--tooltip-top) auto auto var(--tooltip-left) !important;
        overflow: visible !important;
        text-wrap: balance;
      }

      :host(:is(.tooltip-n, .tooltip-nw, .tooltip-ne)) {
        --tooltip-top: calc(var(--tool-tip-position-top, 0) - var(--overlay-offset, 0.25rem));
        --tooltip-left: var(--tool-tip-position-left);
      }

      :host(:is(.tooltip-s, .tooltip-sw, .tooltip-se)) {
        --tooltip-top: calc(var(--tool-tip-position-top, 0) + var(--overlay-offset, 0.25rem));
        --tooltip-left: var(--tool-tip-position-left);
      }

      :host(.tooltip-w) {
        --tooltip-top: var(--tool-tip-position-top);
        --tooltip-left: calc(var(--tool-tip-position-left, 0) - var(--overlay-offset, 0.25rem));
      }

      :host(.tooltip-e) {
        --tooltip-top: var(--tool-tip-position-top);
        --tooltip-left: calc(var(--tool-tip-position-left, 0) + var(--overlay-offset, 0.25rem));
      }

      :host:after{
        position: absolute;
        display: block;
        right: 0;
        left: 0;
        height: var(--overlay-offset, 0.25rem);
        content: "";
      }

      :host(.tooltip-s):after,
      :host(.tooltip-se):after,
      :host(.tooltip-sw):after {
        bottom: 100%
      }

      :host(.tooltip-n):after,
      :host(.tooltip-ne):after,
      :host(.tooltip-nw):after {
        top: 100%;
      }

      @keyframes tooltip-appear {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }

      :host(:popover-open),
      :host(:popover-open):before {
        animation-name: tooltip-appear;
        animation-duration: .1s;
        animation-fill-mode: forwards;
        animation-timing-function: ease-in;
      }

      :host(.\:popover-open) {
        animation-name: tooltip-appear;
        animation-duration: .1s;
        animation-fill-mode: forwards;
        animation-timing-function: ease-in;
      }

      @media (forced-colors: active) {
        :host {
          outline: solid 1px transparent;
        }

        :host:before {
          display: none;
        }
      }
    </style><slot></slot></template>Dismiss alert</tool-tip>


  
</div>
        
          
    </div>

  <div id="start-of-content" class="show-on-focus"></div>








    <div id="js-flash-container" class="flash-container" data-turbo-replace="">




  <template class="js-flash-template"></template>
</div>


    
  <notification-shelf-watcher data-base-url="https://github.com/notifications/beta/shelf" data-channel="eyJjIjoibm90aWZpY2F0aW9uLWNoYW5nZWQ6MjQzOTM0ODEzIiwidCI6MTc2MzEwNjE5Mn0=--032cc3f95b505d8c9e6a36cfc69f281524c4bfb3ea2e69592d99fcbfaf39d86b" data-view-component="true" class="js-socket-channel" data-refresh-delay="500" data-catalyst="" data-throttle-delay="5000"></notification-shelf-watcher>
  <div hidden="" data-initial="" data-target="notification-shelf-watcher.placeholder"></div>






  <div class="application-main " data-commit-hovercards-enabled="" data-discussion-hovercards-enabled="" data-issue-and-pr-hovercards-enabled="" data-project-hovercards-enabled="">
        <div itemscope="" itemtype="http://schema.org/SoftwareSourceCode" class="">
    <main id="js-repo-pjax-container">
      
      






    
  <div id="repository-container-header" data-turbo-replace="" hidden=""></div>




<turbo-frame id="repo-content-turbo-frame" target="_top" data-turbo-action="advance" class="">
    <div id="repo-content-pjax-container" class="repository-content ">
      <a href="https://github.dev/" class="d-none js-github-dev-shortcut" data-hotkey=".,Mod+Alt+.">Open in github.dev</a>
  <a href="https://github.dev/" class="d-none js-github-dev-new-tab-shortcut" data-hotkey="Shift+.,Shift+&gt;,&gt;" target="_blank" rel="noopener noreferrer">Open in a new github.dev tab</a>
    <a class="d-none" data-hotkey=",,Mod+Alt+," target="_blank" href="https://github.com/codespaces/new/karl-sketch/DAP/tree/main?resume=1">Open in codespace</a>




    
      
    








<react-app app-name="react-code-view" initial-path="/karl-sketch/DAP/blob/main/index.html" style="display: block; min-height: calc(100vh - 64px);" data-attempted-ssr="true" data-ssr="true" data-lazy="false" data-alternate="false" data-data-router-enabled="false" data-react-profiling="false" data-catalyst="" class="loaded">
  
  <script type="application/json" data-target="react-app.embeddedData">{"payload":{"allShortcutsEnabled":true,"fileTree":{"":{"items":[{"name":"README.md","path":"README.md","contentType":"file"},{"name":"index.html","path":"index.html","contentType":"file"},{"name":"script.js","path":"script.js","contentType":"file"},{"name":"style.css","path":"style.css","contentType":"file"}],"totalCount":4}},"fileTreeProcessingTime":2.9634090000000004,"foldersToFetch":[],"incompleteFileTree":false,"repo":{"id":1095346741,"defaultBranch":"main","name":"DAP","ownerLogin":"karl-sketch","currentUserCanPush":false,"isFork":false,"isEmpty":false,"createdAt":"2025-11-13T07:38:55.000+08:00","ownerAvatar":"https://avatars.githubusercontent.com/u/199311458?v=4","public":true,"private":false,"isOrgOwned":false},"codeLineWrapEnabled":false,"symbolsExpanded":false,"treeExpanded":true,"refInfo":{"name":"main","listCacheKey":"v0:1762990780.0","canEdit":true,"refType":"branch","currentOid":"34139a1a2362c81cf71a1ed8722b9fda9808b7ea","canEditOnDefaultBranch":true,"fileExistsOnDefault":true},"path":"index.html","currentUser":{"id":243934813,"login":"lizamiebenzal79-gif","userEmail":"lizamiebenzal79@gmail.com"},"blob":{"rawLines":["\u003c!DOCTYPE html\u003e","\u003chtml lang=\"en\"\u003e","\u003chead\u003e","    \u003cmeta charset=\"UTF-8\"\u003e","    \u003cmeta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"\u003e","    \u003ctitle\u003eDevice Asset Profiler\u003c/title\u003e","    \u003clink rel=\"stylesheet\" href=\"style.css\"\u003e","\u003c/head\u003e","\u003cbody\u003e"," ","    \u003cdiv id=\"authScreen\" class=\"screen\"\u003e","        \u003cdiv class=\"auth-container\"\u003e","            \u003cdiv class=\"auth-header\"\u003e","                \u003cdiv class=\"logo\"\u003e","                    \u003csvg width=\"40\" height=\"40\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"\u003e","                        \u003crect x=\"2\" y=\"2\" width=\"20\" height=\"8\" rx=\"2\" ry=\"2\"\u003e\u003c/rect\u003e","                        \u003crect x=\"2\" y=\"14\" width=\"20\" height=\"8\" rx=\"2\" ry=\"2\"\u003e\u003c/rect\u003e","                        \u003cline x1=\"6\" y1=\"6\" x2=\"6.01\" y2=\"6\"\u003e\u003c/line\u003e","                        \u003cline x1=\"6\" y1=\"18\" x2=\"6.01\" y2=\"18\"\u003e\u003c/line\u003e","                    \u003c/svg\u003e","                \u003c/div\u003e","                \u003ch1\u003eDevice Asset Profiler\u003c/h1\u003e","                \u003cp\u003eManage your device inventory\u003c/p\u003e","            \u003c/div\u003e","","            \u003cdiv class=\"auth-tabs\"\u003e","                \u003cbutton class=\"tab-btn active\" onclick=\"switchTab('login')\"\u003eLogin\u003c/button\u003e","                \u003cbutton class=\"tab-btn\" onclick=\"switchTab('register')\"\u003eRegister\u003c/button\u003e","            \u003c/div\u003e","","            \u003cform id=\"loginForm\" class=\"auth-form\"\u003e","                \u003cdiv class=\"form-group\"\u003e","                    \u003clabel\u003eEmail\u003c/label\u003e","                    \u003cinput type=\"email\" id=\"loginEmail\" placeholder=\"BSIS@example.com\" required\u003e","                \u003c/div\u003e","                \u003cdiv class=\"form-group\"\u003e","                    \u003clabel\u003ePassword\u003c/label\u003e","                    \u003cinput type=\"password\" id=\"loginPassword\" placeholder=\"••••••••\" required\u003e","                \u003c/div\u003e","                \u003cbutton type=\"submit\" class=\"btn btn-primary\"\u003eSign In\u003c/button\u003e","            \u003c/form\u003e","","            \u003cform id=\"registerForm\" class=\"auth-form\" style=\"display: none;\"\u003e","                \u003cdiv class=\"form-group\"\u003e","                    \u003clabel\u003eEmail\u003c/label\u003e","                    \u003cinput type=\"email\" id=\"registerEmail\" placeholder=\"BSIS@example.com\" required\u003e","                \u003c/div\u003e","                \u003cdiv class=\"form-group\"\u003e","                    \u003clabel\u003ePassword\u003c/label\u003e","                    \u003cinput type=\"password\" id=\"registerPassword\" placeholder=\"••••••••\" required\u003e","                \u003c/div\u003e","                \u003cdiv class=\"form-group\"\u003e","                    \u003clabel\u003eConfirm Password\u003c/label\u003e","                    \u003cinput type=\"password\" id=\"confirmPassword\" placeholder=\"••••••••\" required\u003e","                \u003c/div\u003e","                \u003cbutton type=\"submit\" class=\"btn btn-primary\"\u003eCreate Account\u003c/button\u003e","            \u003c/form\u003e","        \u003c/div\u003e","    \u003c/div\u003e","","    \u003cdiv id=\"dashboardScreen\" class=\"screen\" style=\"display: none;\"\u003e","        \u003cheader class=\"header\"\u003e","            \u003cdiv class=\"header-content\"\u003e","                \u003cdiv class=\"header-left\"\u003e","                    \u003cdiv class=\"logo\"\u003e","                        \u003csvg width=\"32\" height=\"32\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"\u003e","                            \u003crect x=\"2\" y=\"2\" width=\"20\" height=\"8\" rx=\"2\" ry=\"2\"\u003e\u003c/rect\u003e","                            \u003crect x=\"2\" y=\"14\" width=\"20\" height=\"8\" rx=\"2\" ry=\"2\"\u003e\u003c/rect\u003e","                            \u003cline x1=\"6\" y1=\"6\" x2=\"6.01\" y2=\"6\"\u003e\u003c/line\u003e","                            \u003cline x1=\"6\" y1=\"18\" x2=\"6.01\" y2=\"18\"\u003e\u003c/line\u003e","                        \u003c/svg\u003e","                    \u003c/div\u003e","                    \u003cdiv\u003e","                        \u003ch2\u003eDevice Asset Profiler\u003c/h2\u003e","                        \u003cp class=\"user-email\" id=\"userEmail\"\u003e\u003c/p\u003e","                    \u003c/div\u003e","                \u003c/div\u003e","                \u003cbutton class=\"btn btn-outline\" onclick=\"logout()\"\u003e","                    \u003csvg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"\u003e","                        \u003cpath d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\"\u003e\u003c/path\u003e","                        \u003cpolyline points=\"16 17 21 12 16 7\"\u003e\u003c/polyline\u003e","                        \u003cline x1=\"21\" y1=\"12\" x2=\"9\" y2=\"12\"\u003e\u003c/line\u003e","                    \u003c/svg\u003e","                    Logout","                \u003c/button\u003e","            \u003c/div\u003e","        \u003c/header\u003e","","        \u003cmain class=\"main-content\"\u003e","            \u003cdiv class=\"toolbar\"\u003e","                \u003cdiv\u003e","                    \u003ch3\u003eMy Devices\u003c/h3\u003e","                    \u003cp class=\"device-count\" id=\"deviceCount\"\u003e0 devices registered\u003c/p\u003e","                \u003c/div\u003e","                \u003cbutton class=\"btn btn-primary\" onclick=\"openAddDevice()\"\u003e","                    \u003csvg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"\u003e","                        \u003cline x1=\"12\" y1=\"5\" x2=\"12\" y2=\"19\"\u003e\u003c/line\u003e","                        \u003cline x1=\"5\" y1=\"12\" x2=\"19\" y2=\"12\"\u003e\u003c/line\u003e","                    \u003c/svg\u003e","                    Add Device","                \u003c/button\u003e","            \u003c/div\u003e","","            \u003cdiv id=\"emptyState\" class=\"empty-state\"\u003e","                \u003cdiv class=\"empty-icon\"\u003e","                    \u003csvg width=\"48\" height=\"48\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"\u003e","                        \u003crect x=\"2\" y=\"3\" width=\"20\" height=\"14\" rx=\"2\" ry=\"2\"\u003e\u003c/rect\u003e","                        \u003cline x1=\"8\" y1=\"21\" x2=\"16\" y2=\"21\"\u003e\u003c/line\u003e","                        \u003cline x1=\"12\" y1=\"17\" x2=\"12\" y2=\"21\"\u003e\u003c/line\u003e","                    \u003c/svg\u003e","                \u003c/div\u003e","                \u003ch4\u003eNo devices yet\u003c/h4\u003e","                \u003cp\u003eGet started by adding your first device\u003c/p\u003e","            \u003c/div\u003e","","            \u003cdiv id=\"deviceTable\" class=\"device-table\" style=\"display: none;\"\u003e","                \u003ctable\u003e","                    \u003cthead\u003e","                        \u003ctr\u003e","                            \u003cth\u003eDevice Name\u003c/th\u003e","                            \u003cth\u003eType\u003c/th\u003e","                            \u003cth\u003eStatus\u003c/th\u003e","                            \u003cth\u003eAssigned User\u003c/th\u003e","                            \u003cth\u003eLast Active\u003c/th\u003e","                            \u003cth\u003eActions\u003c/th\u003e","                        \u003c/tr\u003e","                    \u003c/thead\u003e","                    \u003ctbody id=\"deviceTableBody\"\u003e\u003c/tbody\u003e","                \u003c/table\u003e","            \u003c/div\u003e","        \u003c/main\u003e","    \u003c/div\u003e",""," ","    \u003cdiv id=\"deviceDialog\" class=\"dialog-overlay\" style=\"display: none;\"\u003e","        \u003cdiv class=\"dialog\"\u003e","            \u003cdiv class=\"dialog-header\"\u003e","                \u003ch3 id=\"dialogTitle\"\u003eAdd New Device\u003c/h3\u003e","                \u003cbutton class=\"close-btn\" onclick=\"closeDeviceDialog()\"\u003e×\u003c/button\u003e","            \u003c/div\u003e","            \u003cform id=\"deviceForm\"\u003e","                \u003cdiv class=\"form-group\"\u003e","                    \u003clabel\u003eDevice Name\u003c/label\u003e","                    \u003cinput type=\"text\" id=\"deviceName\" placeholder=\"Samsung Galaxy Inutang\" required\u003e","                \u003c/div\u003e","                \u003cdiv class=\"form-group\"\u003e","                    \u003clabel\u003eType\u003c/label\u003e","                    \u003cselect id=\"deviceType\" required\u003e","                        \u003coption value=\"Laptop\"\u003eLaptop\u003c/option\u003e","                        \u003coption value=\"Desktop\"\u003eDesktop\u003c/option\u003e","                        \u003coption value=\"Tablet\"\u003eTablet\u003c/option\u003e","                        \u003coption value=\"Phone\"\u003ePhone\u003c/option\u003e","                        \u003coption value=\"Router\"\u003eRouter\u003c/option\u003e","                        \u003coption value=\"Software\"\u003eSoftware\u003c/option\u003e","                        \u003coption value=\"Hardware\"\u003eHardware\u003c/option\u003e","                        \u003coption value=\"Other\"\u003eOther\u003c/option\u003e","                    \u003c/select\u003e","                \u003c/div\u003e","                \u003cdiv class=\"form-group\"\u003e","                    \u003clabel\u003eStatus\u003c/label\u003e","                    \u003cselect id=\"deviceStatus\" required\u003e","                        \u003coption value=\"Active\"\u003eActive\u003c/option\u003e","                        \u003coption value=\"Inactive\"\u003eInactive\u003c/option\u003e","                        \u003coption value=\"Under Maintenance\"\u003eUnder Maintenance\u003c/option\u003e","                    \u003c/select\u003e","                \u003c/div\u003e","                \u003cdiv class=\"form-group\"\u003e","                    \u003clabel\u003eAssigned User\u003c/label\u003e","                    \u003cinput type=\"text\" id=\"assignedUser\" placeholder=\"BSIS User\" required\u003e","                \u003c/div\u003e","                \u003cdiv class=\"form-group\"\u003e","                    \u003clabel\u003eLast Active Date\u003c/label\u003e","                    \u003cinput type=\"date\" id=\"lastActiveDate\" required\u003e","                \u003c/div\u003e","                \u003cdiv class=\"dialog-footer\"\u003e","                    \u003cbutton type=\"button\" class=\"btn btn-outline\" onclick=\"closeDeviceDialog()\"\u003eCancel\u003c/button\u003e","                    \u003cbutton type=\"submit\" class=\"btn btn-primary\" id=\"saveBtn\"\u003eAdd Device\u003c/button\u003e","                \u003c/div\u003e","            \u003c/form\u003e","        \u003c/div\u003e","    \u003c/div\u003e",""," ","    \u003cdiv id=\"deleteDialog\" class=\"dialog-overlay\" style=\"display: none;\"\u003e","        \u003cdiv class=\"dialog dialog-small\"\u003e","            \u003cdiv class=\"dialog-header\"\u003e","                \u003ch3\u003eDelete Device\u003c/h3\u003e","            \u003c/div\u003e","            \u003cp class=\"dialog-text\"\u003eAre you sure you want to delete \"\u003cspan id=\"deleteDeviceName\"\u003e\u003c/span\u003e\"? This action cannot be undone.\u003c/p\u003e","            \u003cdiv class=\"dialog-footer\"\u003e","                \u003cbutton class=\"btn btn-outline\" onclick=\"closeDeleteDialog()\"\u003eCancel\u003c/button\u003e","                \u003cbutton class=\"btn btn-danger\" onclick=\"confirmDelete()\"\u003eDelete\u003c/button\u003e","            \u003c/div\u003e","        \u003c/div\u003e","    \u003c/div\u003e","","   ","    \u003cdiv id=\"toast\" class=\"toast\"\u003e\u003c/div\u003e","","    \u003cscript src=\"script.js\"\u003e\u003c/script\u003e","\u003c/body\u003e","\u003c/html\u003e"],"stylingDirectives":null,"colorizedLines":["\u003cspan class=pl-c1\u003e\u0026lt;!DOCTYPE html\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e\u003c/span\u003e","\u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ehtml\u003c/span\u003e \u003cspan class=pl-c1\u003elang\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003een\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","\u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ehead\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003emeta\u003c/span\u003e \u003cspan class=pl-c1\u003echarset\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eUTF-8\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003emeta\u003c/span\u003e \u003cspan class=pl-c1\u003ename\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eviewport\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003econtent\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003ewidth=device-width, initial-scale=1.0\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003etitle\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eDevice Asset Profiler\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003etitle\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003elink\u003c/span\u003e \u003cspan class=pl-c1\u003erel\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003estylesheet\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ehref\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003estyle.css\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ehead\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","\u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ebody\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e"," ","    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e \u003cspan class=pl-c1\u003eid\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eauthScreen\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003escreen\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","        \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eauth-container\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","            \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eauth-header\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003elogo\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003esvg\u003c/span\u003e \u003cspan class=pl-c1\u003ewidth\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e40\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eheight\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e40\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eviewBox\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e0 0 24 24\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003efill\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003enone\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003estroke\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003ecurrentColor\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003estroke-width\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e2\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                        \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003erect\u003c/span\u003e \u003cspan class=pl-c1\u003ex\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e2\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ey\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e2\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ewidth\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e20\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eheight\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e8\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003erx\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e2\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ery\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e2\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003erect\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                        \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003erect\u003c/span\u003e \u003cspan class=pl-c1\u003ex\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e2\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ey\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e14\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ewidth\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e20\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eheight\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e8\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003erx\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e2\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ery\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e2\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003erect\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                        \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eline\u003c/span\u003e \u003cspan class=pl-c1\u003ex1\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e6\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ey1\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e6\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ex2\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e6.01\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ey2\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e6\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eline\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                        \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eline\u003c/span\u003e \u003cspan class=pl-c1\u003ex1\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e6\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ey1\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e18\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ex2\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e6.01\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ey2\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e18\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eline\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003esvg\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eh1\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eDevice Asset Profiler\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eh1\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ep\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eManage your device inventory\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ep\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","            \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","","            \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eauth-tabs\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ebutton\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003etab-btn active\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eonclick\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eswitchTab(\u0026#39;login\u0026#39;)\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eLogin\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ebutton\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ebutton\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003etab-btn\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eonclick\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eswitchTab(\u0026#39;register\u0026#39;)\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eRegister\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ebutton\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","            \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","","            \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eform\u003c/span\u003e \u003cspan class=pl-c1\u003eid\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eloginForm\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eauth-form\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eform-group\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003elabel\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eEmail\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003elabel\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003einput\u003c/span\u003e \u003cspan class=pl-c1\u003etype\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eemail\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eid\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eloginEmail\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eplaceholder\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eBSIS@example.com\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003erequired\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eform-group\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003elabel\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003ePassword\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003elabel\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003einput\u003c/span\u003e \u003cspan class=pl-c1\u003etype\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003epassword\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eid\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eloginPassword\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eplaceholder\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e••••••••\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003erequired\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ebutton\u003c/span\u003e \u003cspan class=pl-c1\u003etype\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003esubmit\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003ebtn btn-primary\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eSign In\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ebutton\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","            \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eform\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","","            \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eform\u003c/span\u003e \u003cspan class=pl-c1\u003eid\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eregisterForm\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eauth-form\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003estyle\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003edisplay: none;\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eform-group\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003elabel\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eEmail\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003elabel\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003einput\u003c/span\u003e \u003cspan class=pl-c1\u003etype\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eemail\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eid\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eregisterEmail\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eplaceholder\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eBSIS@example.com\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003erequired\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eform-group\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003elabel\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003ePassword\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003elabel\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003einput\u003c/span\u003e \u003cspan class=pl-c1\u003etype\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003epassword\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eid\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eregisterPassword\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eplaceholder\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e••••••••\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003erequired\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eform-group\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003elabel\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eConfirm Password\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003elabel\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003einput\u003c/span\u003e \u003cspan class=pl-c1\u003etype\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003epassword\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eid\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003econfirmPassword\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eplaceholder\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e••••••••\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003erequired\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ebutton\u003c/span\u003e \u003cspan class=pl-c1\u003etype\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003esubmit\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003ebtn btn-primary\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eCreate Account\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ebutton\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","            \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eform\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","        \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","    \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","","    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e \u003cspan class=pl-c1\u003eid\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003edashboardScreen\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003escreen\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003estyle\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003edisplay: none;\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","        \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eheader\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eheader\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","            \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eheader-content\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eheader-left\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003elogo\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                        \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003esvg\u003c/span\u003e \u003cspan class=pl-c1\u003ewidth\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e32\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eheight\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e32\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eviewBox\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e0 0 24 24\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003efill\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003enone\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003estroke\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003ecurrentColor\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003estroke-width\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e2\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                            \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003erect\u003c/span\u003e \u003cspan class=pl-c1\u003ex\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e2\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ey\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e2\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ewidth\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e20\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eheight\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e8\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003erx\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e2\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ery\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e2\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003erect\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                            \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003erect\u003c/span\u003e \u003cspan class=pl-c1\u003ex\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e2\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ey\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e14\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ewidth\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e20\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eheight\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e8\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003erx\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e2\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ery\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e2\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003erect\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                            \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eline\u003c/span\u003e \u003cspan class=pl-c1\u003ex1\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e6\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ey1\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e6\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ex2\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e6.01\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ey2\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e6\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eline\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                            \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eline\u003c/span\u003e \u003cspan class=pl-c1\u003ex1\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e6\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ey1\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e18\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ex2\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e6.01\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ey2\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e18\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eline\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                        \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003esvg\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                        \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eh2\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eDevice Asset Profiler\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eh2\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                        \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ep\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003euser-email\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eid\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003euserEmail\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ep\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ebutton\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003ebtn btn-outline\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eonclick\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003elogout()\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003esvg\u003c/span\u003e \u003cspan class=pl-c1\u003ewidth\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e16\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eheight\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e16\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eviewBox\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e0 0 24 24\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003efill\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003enone\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003estroke\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003ecurrentColor\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003estroke-width\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e2\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                        \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003epath\u003c/span\u003e \u003cspan class=pl-c1\u003ed\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eM9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003epath\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                        \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003epolyline\u003c/span\u003e \u003cspan class=pl-c1\u003epoints\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e16 17 21 12 16 7\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003epolyline\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                        \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eline\u003c/span\u003e \u003cspan class=pl-c1\u003ex1\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e21\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ey1\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e12\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ex2\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e9\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ey2\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e12\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eline\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003esvg\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    Logout","                \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ebutton\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","            \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","        \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eheader\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","","        \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003emain\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003emain-content\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","            \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003etoolbar\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eh3\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eMy Devices\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eh3\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ep\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003edevice-count\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eid\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003edeviceCount\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e0 devices registered\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ep\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ebutton\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003ebtn btn-primary\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eonclick\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eopenAddDevice()\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003esvg\u003c/span\u003e \u003cspan class=pl-c1\u003ewidth\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e16\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eheight\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e16\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eviewBox\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e0 0 24 24\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003efill\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003enone\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003estroke\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003ecurrentColor\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003estroke-width\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e2\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                        \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eline\u003c/span\u003e \u003cspan class=pl-c1\u003ex1\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e12\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ey1\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e5\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ex2\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e12\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ey2\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e19\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eline\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                        \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eline\u003c/span\u003e \u003cspan class=pl-c1\u003ex1\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e5\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ey1\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e12\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ex2\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e19\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ey2\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e12\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eline\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003esvg\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    Add Device","                \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ebutton\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","            \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","","            \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e \u003cspan class=pl-c1\u003eid\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eemptyState\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eempty-state\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eempty-icon\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003esvg\u003c/span\u003e \u003cspan class=pl-c1\u003ewidth\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e48\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eheight\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e48\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eviewBox\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e0 0 24 24\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003efill\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003enone\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003estroke\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003ecurrentColor\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003estroke-width\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e2\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                        \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003erect\u003c/span\u003e \u003cspan class=pl-c1\u003ex\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e2\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ey\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e3\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ewidth\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e20\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eheight\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e14\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003erx\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e2\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ery\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e2\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003erect\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                        \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eline\u003c/span\u003e \u003cspan class=pl-c1\u003ex1\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e8\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ey1\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e21\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ex2\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e16\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ey2\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e21\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eline\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                        \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eline\u003c/span\u003e \u003cspan class=pl-c1\u003ex1\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e12\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ey1\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e17\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ex2\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e12\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003ey2\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003e21\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eline\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003esvg\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eh4\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eNo devices yet\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eh4\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ep\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eGet started by adding your first device\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ep\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","            \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","","            \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e \u003cspan class=pl-c1\u003eid\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003edeviceTable\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003edevice-table\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003estyle\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003edisplay: none;\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003etable\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ethead\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                        \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003etr\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                            \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eth\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eDevice Name\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eth\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                            \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eth\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eType\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eth\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                            \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eth\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eStatus\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eth\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                            \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eth\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eAssigned User\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eth\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                            \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eth\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eLast Active\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eth\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                            \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eth\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eActions\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eth\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                        \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003etr\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ethead\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003etbody\u003c/span\u003e \u003cspan class=pl-c1\u003eid\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003edeviceTableBody\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003etbody\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003etable\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","            \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","        \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003emain\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","    \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e",""," ","    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e \u003cspan class=pl-c1\u003eid\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003edeviceDialog\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003edialog-overlay\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003estyle\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003edisplay: none;\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","        \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003edialog\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","            \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003edialog-header\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eh3\u003c/span\u003e \u003cspan class=pl-c1\u003eid\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003edialogTitle\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eAdd New Device\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eh3\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ebutton\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eclose-btn\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eonclick\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003ecloseDeviceDialog()\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e×\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ebutton\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","            \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","            \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eform\u003c/span\u003e \u003cspan class=pl-c1\u003eid\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003edeviceForm\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eform-group\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003elabel\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eDevice Name\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003elabel\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003einput\u003c/span\u003e \u003cspan class=pl-c1\u003etype\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003etext\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eid\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003edeviceName\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eplaceholder\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eSamsung Galaxy Inutang\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003erequired\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eform-group\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003elabel\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eType\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003elabel\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eselect\u003c/span\u003e \u003cspan class=pl-c1\u003eid\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003edeviceType\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003erequired\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                        \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eoption\u003c/span\u003e \u003cspan class=pl-c1\u003evalue\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eLaptop\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eLaptop\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eoption\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                        \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eoption\u003c/span\u003e \u003cspan class=pl-c1\u003evalue\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eDesktop\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eDesktop\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eoption\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                        \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eoption\u003c/span\u003e \u003cspan class=pl-c1\u003evalue\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eTablet\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eTablet\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eoption\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                        \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eoption\u003c/span\u003e \u003cspan class=pl-c1\u003evalue\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003ePhone\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003ePhone\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eoption\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                        \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eoption\u003c/span\u003e \u003cspan class=pl-c1\u003evalue\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eRouter\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eRouter\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eoption\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                        \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eoption\u003c/span\u003e \u003cspan class=pl-c1\u003evalue\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eSoftware\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eSoftware\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eoption\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                        \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eoption\u003c/span\u003e \u003cspan class=pl-c1\u003evalue\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eHardware\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eHardware\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eoption\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                        \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eoption\u003c/span\u003e \u003cspan class=pl-c1\u003evalue\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eOther\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eOther\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eoption\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eselect\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eform-group\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003elabel\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eStatus\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003elabel\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eselect\u003c/span\u003e \u003cspan class=pl-c1\u003eid\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003edeviceStatus\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003erequired\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                        \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eoption\u003c/span\u003e \u003cspan class=pl-c1\u003evalue\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eActive\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eActive\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eoption\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                        \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eoption\u003c/span\u003e \u003cspan class=pl-c1\u003evalue\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eInactive\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eInactive\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eoption\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                        \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eoption\u003c/span\u003e \u003cspan class=pl-c1\u003evalue\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eUnder Maintenance\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eUnder Maintenance\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eoption\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eselect\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eform-group\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003elabel\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eAssigned User\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003elabel\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003einput\u003c/span\u003e \u003cspan class=pl-c1\u003etype\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003etext\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eid\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eassignedUser\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eplaceholder\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eBSIS User\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003erequired\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003eform-group\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003elabel\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eLast Active Date\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003elabel\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003einput\u003c/span\u003e \u003cspan class=pl-c1\u003etype\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003edate\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eid\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003elastActiveDate\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003erequired\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003edialog-footer\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ebutton\u003c/span\u003e \u003cspan class=pl-c1\u003etype\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003ebutton\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003ebtn btn-outline\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eonclick\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003ecloseDeviceDialog()\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eCancel\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ebutton\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ebutton\u003c/span\u003e \u003cspan class=pl-c1\u003etype\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003esubmit\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003ebtn btn-primary\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eid\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003esaveBtn\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eAdd Device\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ebutton\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","            \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eform\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","        \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","    \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e",""," ","    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e \u003cspan class=pl-c1\u003eid\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003edeleteDialog\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003edialog-overlay\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003estyle\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003edisplay: none;\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","        \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003edialog dialog-small\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","            \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003edialog-header\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003eh3\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eDelete Device\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003eh3\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","            \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","            \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ep\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003edialog-text\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eAre you sure you want to delete \u0026quot;\u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003espan\u003c/span\u003e \u003cspan class=pl-c1\u003eid\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003edeleteDeviceName\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003espan\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e\u0026quot;? This action cannot be undone.\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ep\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","            \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003edialog-footer\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ebutton\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003ebtn btn-outline\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eonclick\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003ecloseDeleteDialog()\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eCancel\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ebutton\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","                \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ebutton\u003c/span\u003e \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003ebtn btn-danger\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eonclick\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003econfirmDelete()\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003eDelete\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ebutton\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","            \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","        \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","    \u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","","   ","    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e \u003cspan class=pl-c1\u003eid\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003etoast\u003c/span\u003e\u0026quot; \u003cspan class=pl-c1\u003eclass\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003etoast\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ediv\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","","    \u003cspan class=pl-kos\u003e\u0026lt;\u003c/span\u003e\u003cspan class=pl-ent\u003escript\u003c/span\u003e \u003cspan class=pl-c1\u003esrc\u003c/span\u003e=\u0026quot;\u003cspan class=pl-s\u003escript.js\u003c/span\u003e\u0026quot;\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003escript\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ebody\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e","\u003cspan class=pl-kos\u003e\u0026lt;/\u003c/span\u003e\u003cspan class=pl-ent\u003ehtml\u003c/span\u003e\u003cspan class=pl-kos\u003e\u0026gt;\u003c/span\u003e"],"csv":null,"csvError":null,"copilotSWEAgentEnabled":false,"dependabotInfo":{"showConfigurationBanner":false,"configFilePath":null,"networkDependabotPath":"/karl-sketch/DAP/network/updates","dismissConfigurationNoticePath":"/settings/dismiss-notice/dependabot_configuration_notice","configurationNoticeDismissed":false},"displayName":"index.html","displayUrl":"https://github.com/karl-sketch/DAP/blob/main/index.html?raw=true","headerInfo":{"blobSize":"8.94 KB","deleteTooltip":"Fork this repository and delete the file","editTooltip":"Fork this repository and edit the file","ghDesktopPath":"https://desktop.github.com","isGitLfs":false,"onBranch":true,"shortPath":"30c6d8d","siteNavLoginPath":"/login?return_to=https%3A%2F%2Fgithub.com%2Fkarl-sketch%2FDAP%2Fblob%2Fmain%2Findex.html","isCSV":false,"isRichtext":false,"toc":null,"lineInfo":{"truncatedLoc":"202","truncatedSloc":"187"},"mode":"file"},"image":false,"isCodeownersFile":null,"isPlain":false,"isValidLegacyIssueTemplate":false,"issueTemplate":null,"discussionTemplate":null,"language":"HTML","languageID":146,"large":false,"planSupportInfo":{"repoIsFork":null,"repoOwnedByCurrentUser":null,"requestFullPath":"/karl-sketch/DAP/blob/main/index.html","showFreeOrgGatedFeatureMessage":null,"showPlanSupportBanner":null,"upgradeDataAttributes":null,"upgradePath":null},"publishBannersInfo":{"dismissActionNoticePath":"/settings/dismiss-notice/publish_action_from_dockerfile","releasePath":"/karl-sketch/DAP/releases/new?marketplace=true","showPublishActionBanner":false},"rawBlobUrl":"https://github.com/karl-sketch/DAP/raw/refs/heads/main/index.html","renderImageOrRaw":false,"richText":null,"renderedFileInfo":null,"shortPath":null,"symbolsEnabled":true,"tabSize":4,"topBannersInfo":{"overridingGlobalFundingFile":false,"globalPreferredFundingPath":null,"showInvalidCitationWarning":false,"citationHelpUrl":"https://docs.github.com/github/creating-cloning-and-archiving-repositories/creating-a-repository-on-github/about-citation-files","actionsOnboardingTip":null},"truncated":false,"viewable":true,"workflowRedirectUrl":null,"symbols":{"timed_out":false,"not_analyzed":true,"symbols":[]}},"copilotInfo":{"documentationUrl":"https://docs.github.com/copilot/overview-of-github-copilot/about-github-copilot-for-individuals","notices":{"codeViewPopover":{"dismissed":false,"dismissPath":"/settings/dismiss-notice/code_view_copilot_popover"}},"userAccess":{"hasSubscriptionEnded":false,"orgHasCFBAccess":false,"userHasCFIAccess":false,"userHasOrgs":false,"userIsOrgAdmin":false,"userIsOrgMember":false,"business":null,"featureRequestInfo":null}},"copilotAccessAllowed":false,"copilotSpacesEnabled":false,"modelsAccessAllowed":false,"modelsRepoIntegrationEnabled":false,"isMarketplaceEnabled":true,"csrf_tokens":{"/karl-sketch/DAP/branches":{"post":"yh7pYuL61Ag8_4Gn7PFwwLdJTtJBeAxt_6VkWbUSLf8VbqSDOLWPUqwUfJV-YwOUIQFtaPpvGZXH5YMVu0Kskg"},"/repos/preferences":{"post":"fCVKPUAUlmaDYWBLyxijVHWPbBV_vYnJv7UmKykPyIY0UaYMwos4FNGmC2_7eRoRf1yJN8d4nH-QZFJKUjM5wg"}}},"title":"DAP/index.html at main · karl-sketch/DAP","appPayload":{"helpUrl":"https://docs.github.com","findFileWorkerPath":"/assets-cdn/worker/find-file-worker-0cea8c6113ab.js","findInFileWorkerPath":"/assets-cdn/worker/find-in-file-worker-105a4a160ddd.js","githubDevUrl":"https://github.dev/","enabled_features":{"code_nav_ui_events":false,"react_blob_overlay":true,"accessible_code_button":true}}}</script>
  <div data-target="react-app.reactRoot"><meta data-hydrostats="publish"> <!-- --> <!-- --> <button hidden="" data-testid="header-permalink-button" data-hotkey-scope="read-only-cursor-text-area" data-hotkey="y,Shift+Y"></button><button hidden="" data-hotkey="y,Shift+Y"></button><div><div style="--spacing:var(--spacing-none)" class="prc-PageLayout-PageLayoutRoot-1zlEO"><div class="prc-PageLayout-PageLayoutWrapper-s2ao4" data-width="full"><div class="prc-PageLayout-PageLayoutContent-jzDMn"><div tabindex="0" class="Box-sc-62in7e-0 jmjlbk"><div class="prc-PageLayout-PaneWrapper-nGO0U ReposFileTreePane-module__Pane--D26Sw ReposFileTreePane-module__HidePane--a07q8" style="--offset-header:0px;--spacing-row:var(--spacing-none);--spacing-column:var(--spacing-none)" data-is-hidden="false" data-position="start" data-sticky="true"><div class="prc-PageLayout-HorizontalDivider-CYLp5 prc-PageLayout-PaneHorizontalDivider-4exOb" data-variant-regular="none" data-variant-narrow="none" data-position="start" style="--spacing-divider:var(--spacing-none);--spacing:var(--spacing-none)"></div><div class="prc-PageLayout-Pane-Vl5LI" data-resizable="true" style="--spacing:var(--spacing-none);--pane-min-width:256px;--pane-max-width:calc(100vw - var(--pane-max-width-diff));--pane-width-size:var(--pane-width-large);--pane-width:320px"><div><div id="repos-file-tree" class="Box-sc-62in7e-0 kLUbuG"><div class="ReposFileTreePane-module__Box_1--ZT_4S"><div class="Box-sc-62in7e-0 fvNWEZ"><h2 class="use-tree-pane-module__Heading--iI_ad prc-Heading-Heading-6CmGO"><button data-component="IconButton" type="button" data-testid="collapse-file-tree-button" aria-expanded="true" aria-controls="repos-file-tree" class="prc-Button-ButtonBase-c50BI position-relative ExpandFileTreeButton-module__expandButton--oKI1R fgColor-muted prc-Button-IconButton-szpyj" data-loading="false" data-no-visuals="true" data-size="medium" data-variant="invisible" aria-describedby=":R756mplab:-loading-announcement" aria-labelledby=":R156mplab:" data-hotkey="Control+b"><svg aria-hidden="true" focusable="false" class="octicon octicon-sidebar-expand" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align:text-bottom"><path d="m4.177 7.823 2.396-2.396A.25.25 0 0 1 7 5.604v4.792a.25.25 0 0 1-.427.177L4.177 8.177a.25.25 0 0 1 0-.354Z"></path><path d="M0 1.75C0 .784.784 0 1.75 0h12.5C15.216 0 16 .784 16 1.75v12.5A1.75 1.75 0 0 1 14.25 16H1.75A1.75 1.75 0 0 1 0 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25H9.5v-13Zm12.5 13a.25.25 0 0 0 .25-.25V1.75a.25.25 0 0 0-.25-.25H11v13Z"></path></svg></button><span class="prc-TooltipV2-Tooltip-cYMVY" data-direction="se" aria-hidden="true" id=":R156mplab:" popover="auto">Collapse file tree</span><button hidden="" data-testid="" data-hotkey-scope="read-only-cursor-text-area" data-hotkey="Control+b"></button></h2><h2 class="Heading-sc-1vc165i-0 dWfbpP">Files</h2></div><div class="ReposFileTreePane-module__Box_2--RgzGf"><div class="ReposFileTreePane-module__Box_3--XDLn8"><button type="button" aria-haspopup="true" aria-expanded="false" tabindex="0" style="min-width:0" aria-label="main branch" data-testid="anchor-button" class="prc-Button-ButtonBase-c50BI react-repos-tree-pane-ref-selector width-full ref-selector-class RefSelectorAnchoredOverlay-module__RefSelectorOverlayBtn--D34zl" data-loading="false" data-size="medium" data-variant="default" aria-describedby="ref-picker-repos-header-ref-selector-loading-announcement" id="ref-picker-repos-header-ref-selector" data-hotkey="w"><span data-component="buttonContent" data-align="center" class="prc-Button-ButtonContent-HKbr-"><span data-component="text" class="prc-Button-Label-pTQ3x"><div class="RefSelectorAnchoredOverlay-module__RefSelectorOverlayContainer--mCbv8"><div class="RefSelectorAnchoredOverlay-module__RefSelectorOverlayHeader--D4cnZ"><svg aria-hidden="true" focusable="false" class="octicon octicon-git-branch" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align:text-bottom"><path d="M9.5 3.25a2.25 2.25 0 1 1 3 2.122V6A2.5 2.5 0 0 1 10 8.5H6a1 1 0 0 0-1 1v1.128a2.251 2.251 0 1 1-1.5 0V5.372a2.25 2.25 0 1 1 1.5 0v1.836A2.493 2.493 0 0 1 6 7h4a1 1 0 0 0 1-1v-.628A2.25 2.25 0 0 1 9.5 3.25Zm-6 0a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Zm8.25-.75a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5ZM4.25 12a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Z"></path></svg></div><div class="ref-selector-button-text-container RefSelectorAnchoredOverlay-module__RefSelectorBtnTextContainer--yO402"><span class="RefSelectorAnchoredOverlay-module__RefSelectorText--bxVhQ">&nbsp;<!-- -->main</span></div></div></span><span data-component="trailingVisual" class="prc-Button-Visual-2epfX prc-Button-VisualWrap-Db-eB"><svg aria-hidden="true" focusable="false" class="octicon octicon-triangle-down" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align:text-bottom"><path d="m4.427 7.427 3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z"></path></svg></span></span></button><button hidden="" data-testid="ref-selector-hotkey-button" data-hotkey-scope="read-only-cursor-text-area" data-hotkey="w"></button></div><div class="ReposFileTreePane-module__Box_4--TLAAU"><a data-component="IconButton" type="button" class="prc-Button-ButtonBase-c50BI ReposFileTreePane-module__IconButton--fpuBk prc-Button-IconButton-szpyj" data-loading="false" data-no-visuals="true" data-size="medium" data-variant="default" aria-describedby=":R6q6mplab:-loading-announcement" aria-labelledby=":Rq6mplab:" href="https://github.com/karl-sketch/DAP/new/main" data-discover="true"><svg aria-hidden="true" focusable="false" class="octicon octicon-plus" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align:text-bottom"><path d="M7.75 2a.75.75 0 0 1 .75.75V7h4.25a.75.75 0 0 1 0 1.5H8.5v4.25a.75.75 0 0 1-1.5 0V8.5H2.75a.75.75 0 0 1 0-1.5H7V2.75A.75.75 0 0 1 7.75 2Z"></path></svg></a><span class="prc-TooltipV2-Tooltip-cYMVY" data-direction="n" aria-hidden="true" id=":Rq6mplab:" popover="auto">Add file</span><button data-component="IconButton" type="button" class="prc-Button-ButtonBase-c50BI IconButton__StyledIconButton-sc-i53dt6-0 bWhDnA SearchButton-module__IconButton--kxA3Q prc-Button-IconButton-szpyj" data-loading="false" data-no-visuals="true" data-size="medium" data-variant="default" aria-describedby=":Rra6mplab:-loading-announcement" aria-labelledby=":R3a6mplab:" data-hotkey="/"><svg aria-hidden="true" focusable="false" class="octicon octicon-search" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align:text-bottom"><path d="M10.68 11.74a6 6 0 0 1-7.922-8.982 6 6 0 0 1 8.982 7.922l3.04 3.04a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215ZM11.5 7a4.499 4.499 0 1 0-8.997 0A4.499 4.499 0 0 0 11.5 7Z"></path></svg></button><span class="prc-TooltipV2-Tooltip-cYMVY" data-direction="nw" aria-hidden="true" id=":R3a6mplab:" popover="auto">Search this repository</span><button hidden="" data-testid="" data-hotkey-scope="read-only-cursor-text-area" data-hotkey="/"></button></div></div></div><div class="Box-sc-62in7e-0 ReposFileTreePane-module__FileResultsList--YEf_n"><span class="TextInput__StyledTextInput-sc-ttxlvl-0 d-flex FileResultsList-module__FilesSearchBox--fSAh3 TextInput-wrapper prc-components-TextInputWrapper-i1ofR prc-components-TextInputBaseWrapper-ueK9q" data-leading-visual="true" data-trailing-visual="true" aria-busy="false"><span class="TextInput-icon" id=":R5amplab:" aria-hidden="true"><svg aria-hidden="true" focusable="false" class="octicon octicon-search" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align:text-bottom"><path d="M10.68 11.74a6 6 0 0 1-7.922-8.982 6 6 0 0 1 8.982 7.922l3.04 3.04a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215ZM11.5 7a4.499 4.499 0 1 0-8.997 0A4.499 4.499 0 0 0 11.5 7Z"></path></svg></span><input type="text" aria-label="Go to file" role="combobox" aria-controls="file-results-list" aria-expanded="false" aria-haspopup="dialog" autocorrect="off" spellcheck="false" placeholder="Go to file" aria-describedby=":R5amplab: :R5amplabH1:" data-component="input" class="prc-components-Input-Ic-y8" value=""><span class="TextInput-icon" id=":R5amplabH1:" aria-hidden="true"><kbd>t</kbd></span></span></div><button hidden="" data-testid="" data-hotkey-scope="read-only-cursor-text-area" data-hotkey="t,Shift+T"></button><button hidden="" data-hotkey="t,Shift+T"></button><div class="Box-sc-62in7e-0 ReposFileTreePane-module__Box_5--cckih"><div><div class="react-tree-show-tree-items"><div class="ReposFileTreeView-module__Box--bDodO" data-testid="repos-file-tree-container"><nav aria-label="File Tree Navigation"><span class="prc-src-InternalVisuallyHidden-nlR9R" role="status" aria-live="polite" aria-atomic="true"></span><ul role="tree" aria-label="Files" data-truncate-text="true" class="prc-TreeView-TreeViewRootUlStyles-eZtxW"><li class="PRIVATE_TreeView-item prc-TreeView-TreeViewItem-ShJr0" tabindex="-1" id="README.md-item" role="treeitem" aria-labelledby=":r1h:" aria-describedby=":r1i:" aria-level="1" aria-selected="false"><div class="PRIVATE_TreeView-item-container prc-TreeView-TreeViewItemContainer--2Rkn" style="--level: 1; content-visibility: auto; contain-intrinsic-size: auto 2rem;"><div style="grid-area: spacer; display: flex;"><div style="width: 100%; display: flex;"></div></div><div id=":r1h:" class="PRIVATE_TreeView-item-content prc-TreeView-TreeViewItemContent-f0r0b"><div class="PRIVATE_VisuallyHidden prc-TreeView-TreeViewVisuallyHidden-4-mPv" aria-hidden="true" id=":r1i:"></div><div class="PRIVATE_TreeView-item-visual prc-TreeView-TreeViewItemVisual-dRlGq" aria-hidden="true"><svg aria-hidden="true" focusable="false" class="octicon octicon-file" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align: text-bottom;"><path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z"></path></svg></div><span class="PRIVATE_TreeView-item-content-text prc-TreeView-TreeViewItemContentText-smZM-"><span>README.md</span></span></div></div></li><li class="PRIVATE_TreeView-item prc-TreeView-TreeViewItem-ShJr0" tabindex="-1" id="index.html-item" role="treeitem" aria-labelledby=":r1l:" aria-describedby=":r1m:" aria-level="1" aria-selected="false"><div class="PRIVATE_TreeView-item-container prc-TreeView-TreeViewItemContainer--2Rkn" style="--level: 1; content-visibility: auto; contain-intrinsic-size: auto 2rem;"><div style="grid-area: spacer; display: flex;"><div style="width: 100%; display: flex;"></div></div><div id=":r1l:" class="PRIVATE_TreeView-item-content prc-TreeView-TreeViewItemContent-f0r0b"><div class="PRIVATE_VisuallyHidden prc-TreeView-TreeViewVisuallyHidden-4-mPv" aria-hidden="true" id=":r1m:"></div><div class="PRIVATE_TreeView-item-visual prc-TreeView-TreeViewItemVisual-dRlGq" aria-hidden="true"><svg aria-hidden="true" focusable="false" class="octicon octicon-file" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align: text-bottom;"><path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z"></path></svg></div><span class="PRIVATE_TreeView-item-content-text prc-TreeView-TreeViewItemContentText-smZM-"><span>index.html</span></span></div></div></li><li class="PRIVATE_TreeView-item prc-TreeView-TreeViewItem-ShJr0" tabindex="0" id="script.js-item" role="treeitem" aria-labelledby=":r1p:" aria-describedby=":r1q:" aria-level="1" aria-selected="false" aria-current="true"><div class="PRIVATE_TreeView-item-container prc-TreeView-TreeViewItemContainer--2Rkn" style="--level: 1;"><div style="grid-area: spacer; display: flex;"><div style="width: 100%; display: flex;"></div></div><div id=":r1p:" class="PRIVATE_TreeView-item-content prc-TreeView-TreeViewItemContent-f0r0b"><div class="PRIVATE_VisuallyHidden prc-TreeView-TreeViewVisuallyHidden-4-mPv" aria-hidden="true" id=":r1q:"></div><div class="PRIVATE_TreeView-item-visual prc-TreeView-TreeViewItemVisual-dRlGq" aria-hidden="true"><svg aria-hidden="true" focusable="false" class="octicon octicon-file" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align: text-bottom;"><path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z"></path></svg></div><span class="PRIVATE_TreeView-item-content-text prc-TreeView-TreeViewItemContentText-smZM-"><span>script.js</span></span></div></div></li><li class="PRIVATE_TreeView-item prc-TreeView-TreeViewItem-ShJr0" tabindex="-1" id="style.css-item" role="treeitem" aria-labelledby=":r1t:" aria-describedby=":r1u:" aria-level="1" aria-selected="false"><div class="PRIVATE_TreeView-item-container prc-TreeView-TreeViewItemContainer--2Rkn" style="--level: 1; content-visibility: auto; contain-intrinsic-size: auto 2rem;"><div style="grid-area: spacer; display: flex;"><div style="width: 100%; display: flex;"></div></div><div id=":r1t:" class="PRIVATE_TreeView-item-content prc-TreeView-TreeViewItemContent-f0r0b"><div class="PRIVATE_VisuallyHidden prc-TreeView-TreeViewVisuallyHidden-4-mPv" aria-hidden="true" id=":r1u:"></div><div class="PRIVATE_TreeView-item-visual prc-TreeView-TreeViewItemVisual-dRlGq" aria-hidden="true"><svg aria-hidden="true" focusable="false" class="octicon octicon-file" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align: text-bottom;"><path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z"></path></svg></div><span class="PRIVATE_TreeView-item-content-text prc-TreeView-TreeViewItemContentText-smZM-"><span>style.css</span></span></div></div></li></ul></nav></div></div></div></div></div></div></div><div class="prc-PageLayout-VerticalDivider-4A4Qm prc-PageLayout-PaneVerticalDivider-1c9vy" data-variant-narrow="none" data-variant-regular="line" data-variant-wide="line" data-position="start" style="--spacing:var(--spacing-none)"><div class="prc-PageLayout-DraggableHandle-zPw82" data-dragging="false" role="slider" aria-label="Draggable pane splitter" aria-valuemin="256" aria-valuemax="407" aria-valuenow="320" aria-valuetext="Pane width 320 pixels" tabindex="0"></div></div></div></div><div class="prc-PageLayout-ContentWrapper-b-QRo CodeView-module__SplitPageLayout_Content--qxR1C" data-is-hidden-narrow="true"><div class="prc-PageLayout-Content--F7-I" data-width="full" style="--spacing:var(--spacing-none)"><div data-selector="repos-split-pane-content" tabindex="0" class="Box-sc-62in7e-0 cybVuK"><div class="Box-sc-62in7e-0 gSjuRy"><div class="container CodeViewHeader-module__Box--PofRM"><div class="px-3 pt-3 pb-0" id="StickyHeader"><div class="CodeViewHeader-module__Box_1--KpLzV"><div class="CodeViewHeader-module__Box_2--xzDOt"><div class="CodeViewHeader-module__Box_6--iStzT"><div class="Box-sc-62in7e-0 kfsEDb"><nav data-testid="breadcrumbs" aria-labelledby="repos-header-breadcrumb--wide-heading" id="repos-header-breadcrumb--wide" class="Box-sc-62in7e-0 eLrlvS"><h2 class="sr-only ScreenReaderHeading-module__userSelectNone--vlUbc prc-Heading-Heading-6CmGO" data-testid="screen-reader-heading" id="repos-header-breadcrumb--wide-heading">Breadcrumbs</h2><ol class="Box-sc-62in7e-0 fNzIif"><li class="Box-sc-62in7e-0 iRLfgU"><a class="Link__StyledLink-sc-1syctfj-0 htWjsS prc-Link-Link-85e08" data-testid="breadcrumbs-repo-link" href="https://github.com/karl-sketch/DAP/tree/main" data-discover="true">DAP</a></li></ol></nav><div data-testid="breadcrumbs-filename" class="Box-sc-62in7e-0 iRLfgU"><span class="Text__StyledText-sc-1klmep6-0 cJjgAk prc-Text-Text-0ima0" aria-hidden="true">/</span><h1 tabindex="-1" id="file-name-id-wide" class="Heading-sc-1vc165i-0 hJQQvf">script.js</h1></div><button data-component="IconButton" type="button" class="prc-Button-ButtonBase-c50BI ml-2 prc-Button-IconButton-szpyj" data-loading="false" data-no-visuals="true" data-size="small" data-variant="invisible" aria-describedby=":R3nb9lab:-loading-announcement" aria-labelledby=":R3b9lab:"><svg aria-hidden="true" focusable="false" class="octicon octicon-copy" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align: text-bottom;"><path d="M0 6.75C0 5.784.784 5 1.75 5h1.5a.75.75 0 0 1 0 1.5h-1.5a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-1.5a.75.75 0 0 1 1.5 0v1.5A1.75 1.75 0 0 1 9.25 16h-7.5A1.75 1.75 0 0 1 0 14.25Z"></path><path d="M5 1.75C5 .784 5.784 0 6.75 0h7.5C15.216 0 16 .784 16 1.75v7.5A1.75 1.75 0 0 1 14.25 11h-7.5A1.75 1.75 0 0 1 5 9.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z"></path></svg></button><span class="Box-sc-62in7e-0 CopyToClipboardButton-module__tooltip--HDUYz prc-TooltipV2-Tooltip-cYMVY" data-direction="nw" aria-label="Copy path" aria-hidden="true" id=":R3b9lab:" popover="auto" style="top: 90.0156px; left: 438.359px;">Copy path</span></div></div><div class="react-code-view-header-element--wide"><div class="CodeViewHeader-module__Box_7--FZfkg"><div class="d-flex gap-2"> <button hidden="" data-testid="" data-hotkey-scope="read-only-cursor-text-area" data-hotkey="l,Shift+L"></button><button hidden="" data-hotkey="l,Shift+L"></button><button hidden="" data-testid="" data-hotkey-scope="read-only-cursor-text-area" data-hotkey="Mod+Alt+g"></button><button hidden="" data-hotkey="Mod+Alt+g"></button><button type="button" class="prc-Button-ButtonBase-c50BI Button__StyledButtonComponent-sc-vqy3e4-0 hfSsoj NavigationMenu-module__Button--SJihq" data-loading="false" data-no-visuals="true" data-size="medium" data-variant="default" aria-describedby=":R1ahj9lab:-loading-announcement" data-hotkey="b,Shift+B,Control+/ Control+b"><span data-component="buttonContent" data-align="center" class="prc-Button-ButtonContent-HKbr-"><span data-component="text" class="prc-Button-Label-pTQ3x">Blame</span></span></button><button hidden="" data-testid="" data-hotkey-scope="read-only-cursor-text-area" data-hotkey="b,Shift+B,Control+/ Control+b"></button><button data-component="IconButton" type="button" data-testid="more-file-actions-button-nav-menu-wide" aria-haspopup="true" aria-expanded="false" tabindex="0" class="prc-Button-ButtonBase-c50BI js-blob-dropdown-click NavigationMenu-module__IconButton--NqJ_L prc-Button-IconButton-szpyj" data-loading="false" data-no-visuals="true" data-size="medium" data-variant="default" aria-describedby=":Rihj9lab:-loading-announcement" aria-labelledby=":Rfihj9lab:" id=":Rihj9lab:"><svg aria-hidden="true" focusable="false" class="octicon octicon-kebab-horizontal" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align:text-bottom"><path d="M8 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM1.5 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm13 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"></path></svg></button><span class="prc-TooltipV2-Tooltip-cYMVY" data-direction="nw" aria-hidden="true" id=":Rfihj9lab:" popover="auto" style="top: 88.0156px; left: 1230.78px;">More file actions</span> </div></div></div><div class="react-code-view-header-element--narrow"><div class="CodeViewHeader-module__Box_7--FZfkg"><div class="d-flex gap-2"> <button hidden="" data-testid="" data-hotkey-scope="read-only-cursor-text-area" data-hotkey="l,Shift+L"></button><button hidden="" data-hotkey="l,Shift+L"></button><button hidden="" data-testid="" data-hotkey-scope="read-only-cursor-text-area" data-hotkey="Mod+Alt+g"></button><button hidden="" data-hotkey="Mod+Alt+g"></button><button type="button" class="prc-Button-ButtonBase-c50BI Button__StyledButtonComponent-sc-vqy3e4-0 hfSsoj NavigationMenu-module__Button--SJihq" data-loading="false" data-no-visuals="true" data-size="medium" data-variant="default" aria-describedby=":R1ahr9lab:-loading-announcement" data-hotkey="b,Shift+B,Control+/ Control+b"><span data-component="buttonContent" data-align="center" class="prc-Button-ButtonContent-HKbr-"><span data-component="text" class="prc-Button-Label-pTQ3x">Blame</span></span></button><button hidden="" data-testid="" data-hotkey-scope="read-only-cursor-text-area" data-hotkey="b,Shift+B,Control+/ Control+b"></button><button data-component="IconButton" type="button" data-testid="more-file-actions-button-nav-menu-narrow" aria-haspopup="true" aria-expanded="false" tabindex="0" class="prc-Button-ButtonBase-c50BI js-blob-dropdown-click NavigationMenu-module__IconButton--NqJ_L prc-Button-IconButton-szpyj" data-loading="false" data-no-visuals="true" data-size="medium" data-variant="default" aria-describedby=":Rihr9lab:-loading-announcement" aria-labelledby=":Rfihr9lab:" id=":Rihr9lab:"><svg aria-hidden="true" focusable="false" class="octicon octicon-kebab-horizontal" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align:text-bottom"><path d="M8 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM1.5 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm13 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"></path></svg></button><span class="prc-TooltipV2-Tooltip-cYMVY" data-direction="nw" aria-hidden="true" id=":Rfihr9lab:" popover="auto">More file actions</span> </div></div></div></div></div></div></div></div><div class="Box-sc-62in7e-0 jyTWxL react-code-view-bottom-padding"> <div class="BlobTopBanners-module__Box--g_bGk"></div> <!-- --> <!-- --> </div><div class="Box-sc-62in7e-0 jyTWxL"> <!-- --> <!-- --> <button hidden="" data-testid="" data-hotkey="r,Shift+R" data-hotkey-scope="read-only-cursor-text-area"></button><button hidden="" data-hotkey="r,Shift+R"></button><div class="d-flex flex-column border rounded-2 mb-3 pl-1"><div class="LatestCommit-module__Box--Fimpo"><h2 class="sr-only ScreenReaderHeading-module__userSelectNone--vlUbc prc-Heading-Heading-6CmGO" data-testid="screen-reader-heading">Latest commit</h2><div data-testid="latest-commit" class="LatestCommit-module__Box_1--aQ5OG"><div class="CommitAttribution-module__CommitAttributionContainer--Si80C"><div data-testid="author-avatar" class="Box-sc-62in7e-0 AuthorAvatar-module__AuthorAvatarContainer--Z1TF8"><a class="Link__StyledLink-sc-1syctfj-0 prc-Link-Link-85e08" href="https://github.com/karl-sketch" data-testid="avatar-icon-link" data-hovercard-url="/users/karl-sketch/hovercard" aria-keyshortcuts="Alt+ArrowUp"><img data-component="Avatar" class="Box-sc-62in7e-0 kglDHV AuthorAvatar-module__authorAvatarImage--bQzij prc-Avatar-Avatar-ZRS-m" alt="karl-sketch" width="20" height="20" src="./script_files/199311458" data-testid="github-avatar" aria-label="karl-sketch" style="--avatarSize-regular: 20px;"></a><a class="Link__StyledLink-sc-1syctfj-0 iIGVMW AuthorAvatar-module__authorHoverableLink--vw9qe prc-Link-Link-85e08" data-muted="true" href="https://github.com/karl-sketch/DAP/commits?author=karl-sketch" aria-label="commits by karl-sketch" data-hovercard-url="/users/karl-sketch/hovercard" aria-keyshortcuts="Alt+ArrowUp">karl-sketch</a></div><span class=""></span></div><div class="d-none d-sm-flex LatestCommit-module__Box_2--JDY37"><div class="Truncate flex-items-center f5"><span class="Text__StyledText-sc-1klmep6-0 Truncate-text prc-Text-Text-0ima0" data-testid="latest-commit-html"><a href="https://github.com/karl-sketch/DAP/commit/87e1a6be3758e92d6df1ad047ede052faaf9decd" class="Link--secondary" data-pjax="true" data-hovercard-url="/karl-sketch/DAP/commit/87e1a6be3758e92d6df1ad047ede052faaf9decd/hovercard" aria-keyshortcuts="Alt+ArrowUp">script.js</a></span></div><button data-component="IconButton" type="button" data-testid="checks-status-badge-icon" class="prc-Button-ButtonBase-c50BI IconButton__StyledIconButton-sc-i53dt6-0 gUydnL ChecksStatusBadge-module__ChecksStatusBadgeIconButton--rpD4z prc-Button-IconButton-szpyj" data-loading="false" data-no-visuals="true" data-size="small" data-variant="invisible" aria-describedby=":r4i:-loading-announcement" aria-labelledby=":r4h:"><svg aria-hidden="true" focusable="false" class="octicon octicon-check" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align: text-bottom;"><path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z"></path></svg></button><span class="prc-TooltipV2-Tooltip-cYMVY" data-direction="s" aria-hidden="true" id=":r4h:" popover="auto">success</span></div><span class="d-flex d-sm-none fgColor-muted f6"><relative-time tense="past" datetime="2025-11-13T00:53:11.000Z" title="Nov 13, 2025, 8:53 AM GMT+8"><template shadowrootmode="open">yesterday</template>Nov 13, 2025</relative-time></span></div><div class="d-flex flex-shrink-0 gap-2"><div data-testid="latest-commit-details" class="d-none d-sm-flex flex-items-center"><span class="d-flex flex-nowrap fgColor-muted f6"><a class="Link--secondary prc-Link-Link-85e08" aria-label="Commit 87e1a6b" data-hovercard-url="/karl-sketch/DAP/commit/87e1a6be3758e92d6df1ad047ede052faaf9decd/hovercard" href="https://github.com/karl-sketch/DAP/commit/87e1a6be3758e92d6df1ad047ede052faaf9decd" data-discover="true" aria-keyshortcuts="Alt+ArrowUp">87e1a6b</a>&nbsp;·&nbsp;<relative-time tense="past" datetime="2025-11-13T00:53:11.000Z" title="Nov 13, 2025, 8:53 AM GMT+8"><template shadowrootmode="open">yesterday</template>Nov 13, 2025</relative-time></span></div><div class="d-flex gap-2"><h2 class="sr-only ScreenReaderHeading-module__userSelectNone--vlUbc prc-Heading-Heading-6CmGO" data-testid="screen-reader-heading">History</h2><a href="https://github.com/karl-sketch/DAP/commits/main/script.js" class="prc-Button-ButtonBase-c50BI d-none d-lg-flex LinkButton-module__code-view-link-button--thtqc flex-items-center fgColor-default" data-loading="false" data-size="small" data-variant="invisible" aria-describedby=":R2mlal9lab:-loading-announcement"><span data-component="buttonContent" data-align="center" class="prc-Button-ButtonContent-HKbr-"><span data-component="leadingVisual" class="prc-Button-Visual-2epfX prc-Button-VisualWrap-Db-eB"><svg aria-hidden="true" focusable="false" class="octicon octicon-history" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align:text-bottom"><path d="m.427 1.927 1.215 1.215a8.002 8.002 0 1 1-1.6 5.685.75.75 0 1 1 1.493-.154 6.5 6.5 0 1 0 1.18-4.458l1.358 1.358A.25.25 0 0 1 3.896 6H.25A.25.25 0 0 1 0 5.75V2.104a.25.25 0 0 1 .427-.177ZM7.75 4a.75.75 0 0 1 .75.75v2.992l2.028.812a.75.75 0 0 1-.557 1.392l-2.5-1A.751.751 0 0 1 7 8.25v-3.5A.75.75 0 0 1 7.75 4Z"></path></svg></span><span data-component="text" class="prc-Button-Label-pTQ3x"><span class="fgColor-default">History</span></span></span></a><div class="d-sm-none"><button data-component="IconButton" type="button" aria-pressed="false" aria-expanded="false" data-testid="latest-commit-details-toggle" class="prc-Button-ButtonBase-c50BI LatestCommit-module__IconButton--Zxaob prc-Button-IconButton-szpyj" data-loading="false" data-no-visuals="true" data-size="small" data-variant="invisible" aria-describedby=":r4k:-loading-announcement" aria-labelledby=":r4j:"><svg aria-hidden="true" focusable="false" class="octicon octicon-ellipsis" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align: text-bottom;"><path d="M0 5.75C0 4.784.784 4 1.75 4h12.5c.966 0 1.75.784 1.75 1.75v4.5A1.75 1.75 0 0 1 14.25 12H1.75A1.75 1.75 0 0 1 0 10.25ZM12 7a1 1 0 1 0 0 2 1 1 0 0 0 0-2ZM7 8a1 1 0 1 0 2 0 1 1 0 0 0-2 0ZM4 7a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z"></path></svg></button><span class="prc-TooltipV2-Tooltip-cYMVY" data-direction="s" aria-hidden="true" id=":r4j:" popover="auto">Open commit details</span></div><div class="d-flex d-lg-none"><span role="tooltip" aria-label="History" id="history-icon-button-tooltip" class="prc-Tooltip-Tooltip--1XZX prc-Tooltip-Tooltip--n-BOOzB tooltipped-n"><a aria-label="View commit history for this file." href="https://github.com/karl-sketch/DAP/commits/main/script.js" class="prc-Button-ButtonBase-c50BI LinkButton-module__code-view-link-button--thtqc flex-items-center fgColor-default" data-loading="false" data-size="small" data-variant="invisible" aria-describedby=":Rcmlal9lab:-loading-announcement history-icon-button-tooltip"><span data-component="buttonContent" data-align="center" class="prc-Button-ButtonContent-HKbr-"><span data-component="leadingVisual" class="prc-Button-Visual-2epfX prc-Button-VisualWrap-Db-eB"><svg aria-hidden="true" focusable="false" class="octicon octicon-history" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align:text-bottom"><path d="m.427 1.927 1.215 1.215a8.002 8.002 0 1 1-1.6 5.685.75.75 0 1 1 1.493-.154 6.5 6.5 0 1 0 1.18-4.458l1.358 1.358A.25.25 0 0 1 3.896 6H.25A.25.25 0 0 1 0 5.75V2.104a.25.25 0 0 1 .427-.177ZM7.75 4a.75.75 0 0 1 .75.75v2.992l2.028.812a.75.75 0 0 1-.557 1.392l-2.5-1A.751.751 0 0 1 7 8.25v-3.5A.75.75 0 0 1 7.75 4Z"></path></svg></span></span></a></span></div></div></div></div></div><div class="Box-sc-62in7e-0 hGzGyY"><div class="Box-sc-62in7e-0 cJXRZE container"><div class="Box-sc-62in7e-0 fpyUWF react-code-size-details-banner"><div class="react-code-size-details-banner CodeSizeDetails-module__Box--QdxnQ"><div class="text-mono CodeSizeDetails-module__Box_1--_uFDs"><div data-testid="blob-size" class="CodeSizeDetails-module__Truncate_1--er0Uk prc-Truncate-Truncate-A9Wn6" data-inline="true" title="12.4 KB" style="--truncate-max-width:100%"><span>320 lines (263 loc) · 12.4 KB</span></div></div></div><div class="react-code-size-details-banner"><button type="button" style="--button-color:fg.default" aria-haspopup="true" aria-expanded="false" tabindex="0" aria-label="Code 55% faster with GitHub Copilot" class="prc-Button-ButtonBase-c50BI Button__StyledButtonComponent-sc-vqy3e4-0 gWpYFp" data-loading="false" data-size="small" data-variant="invisible" aria-describedby=":Ripal9lab:-loading-announcement" id=":Ripal9lab:"><span data-component="buttonContent" data-align="center" class="prc-Button-ButtonContent-HKbr-"><span data-component="leadingVisual" class="prc-Button-Visual-2epfX prc-Button-VisualWrap-Db-eB"><svg aria-hidden="true" focusable="false" class="octicon octicon-copilot" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align:text-bottom"><path d="M7.998 15.035c-4.562 0-7.873-2.914-7.998-3.749V9.338c.085-.628.677-1.686 1.588-2.065.013-.07.024-.143.036-.218.029-.183.06-.384.126-.612-.201-.508-.254-1.084-.254-1.656 0-.87.128-1.769.693-2.484.579-.733 1.494-1.124 2.724-1.261 1.206-.134 2.262.034 2.944.765.05.053.096.108.139.165.044-.057.094-.112.143-.165.682-.731 1.738-.899 2.944-.765 1.23.137 2.145.528 2.724 1.261.566.715.693 1.614.693 2.484 0 .572-.053 1.148-.254 1.656.066.228.098.429.126.612.012.076.024.148.037.218.924.385 1.522 1.471 1.591 2.095v1.872c0 .766-3.351 3.795-8.002 3.795Zm0-1.485c2.28 0 4.584-1.11 5.002-1.433V7.862l-.023-.116c-.49.21-1.075.291-1.727.291-1.146 0-2.059-.327-2.71-.991A3.222 3.222 0 0 1 8 6.303a3.24 3.24 0 0 1-.544.743c-.65.664-1.563.991-2.71.991-.652 0-1.236-.081-1.727-.291l-.023.116v4.255c.419.323 2.722 1.433 5.002 1.433ZM6.762 2.83c-.193-.206-.637-.413-1.682-.297-1.019.113-1.479.404-1.713.7-.247.312-.369.789-.369 1.554 0 .793.129 1.171.308 1.371.162.181.519.379 1.442.379.853 0 1.339-.235 1.638-.54.315-.322.527-.827.617-1.553.117-.935-.037-1.395-.241-1.614Zm4.155-.297c-1.044-.116-1.488.091-1.681.297-.204.219-.359.679-.242 1.614.091.726.303 1.231.618 1.553.299.305.784.54 1.638.54.922 0 1.28-.198 1.442-.379.179-.2.308-.578.308-1.371 0-.765-.123-1.242-.37-1.554-.233-.296-.693-.587-1.713-.7Z"></path><path d="M6.25 9.037a.75.75 0 0 1 .75.75v1.501a.75.75 0 0 1-1.5 0V9.787a.75.75 0 0 1 .75-.75Zm4.25.75v1.501a.75.75 0 0 1-1.5 0V9.787a.75.75 0 0 1 1.5 0Z"></path></svg></span></span></button></div></div><div class="Box-sc-62in7e-0 iafbuG react-blob-view-header-sticky" id="repos-sticky-header"><div class="BlobViewHeader-module__Box--pvsIA"><div class="react-blob-sticky-header"><div class="Box-sc-62in7e-0 iNRqcN"><div class="FileNameStickyHeader-module__Box_5--xBJ2J"><div class="Box-sc-62in7e-0 igwLyx"><nav data-testid="breadcrumbs" aria-labelledby="sticky-breadcrumb-heading" id="sticky-breadcrumb" class="Box-sc-62in7e-0 eLrlvS"><h2 class="sr-only ScreenReaderHeading-module__userSelectNone--vlUbc prc-Heading-Heading-6CmGO" data-testid="screen-reader-heading" id="sticky-breadcrumb-heading">Breadcrumbs</h2><ol class="Box-sc-62in7e-0 fNzIif"><li class="Box-sc-62in7e-0 iRLfgU"><a class="Link__StyledLink-sc-1syctfj-0 htWjsS prc-Link-Link-85e08" data-testid="breadcrumbs-repo-link" href="https://github.com/karl-sketch/DAP/tree/main" data-discover="true">DAP</a></li></ol></nav><div data-testid="breadcrumbs-filename" class="Box-sc-62in7e-0 iRLfgU"><span class="Text__StyledText-sc-1klmep6-0 sPWzC prc-Text-Text-0ima0" aria-hidden="true">/</span><h1 tabindex="-1" id="sticky-file-name-id" class="Heading-sc-1vc165i-0 cGzJbh">script.js</h1></div></div><button type="button" class="prc-Button-ButtonBase-c50BI Button__StyledButtonComponent-sc-vqy3e4-0 FileNameStickyHeader-module__Button--SaiiH FileNameStickyHeader-module__GoToTopButton--9lB4x" data-loading="false" data-size="small" data-variant="invisible" aria-describedby=":R9cpal9lab:-loading-announcement"><span data-component="buttonContent" data-align="center" class="prc-Button-ButtonContent-HKbr-"><span data-component="leadingVisual" class="prc-Button-Visual-2epfX prc-Button-VisualWrap-Db-eB"><svg aria-hidden="true" focusable="false" class="octicon octicon-arrow-up" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align:text-bottom"><path d="M3.47 7.78a.75.75 0 0 1 0-1.06l4.25-4.25a.75.75 0 0 1 1.06 0l4.25 4.25a.751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018L9 4.81v7.44a.75.75 0 0 1-1.5 0V4.81L4.53 7.78a.75.75 0 0 1-1.06 0Z"></path></svg></span><span data-component="text" class="prc-Button-Label-pTQ3x">Top</span></span></button></div></div></div><div class="Box-sc-62in7e-0 koZdcA BlobViewHeader-module__Box_1--PPihg"><h2 class="sr-only ScreenReaderHeading-module__userSelectNone--vlUbc prc-Heading-Heading-6CmGO" data-testid="screen-reader-heading">File metadata and controls</h2><div class="BlobViewHeader-module__Box_2--G_jCG"><ul aria-label="File view" class="prc-SegmentedControl-SegmentedControl-e7570 BlobTabButtons-module__SegmentedControl--JMGov" data-size="small"><li class="prc-SegmentedControl-Item-7Aq6h" data-selected=""><button aria-current="true" class="prc-SegmentedControl-Button-ojWXD" type="button" style="--separator-color:transparent" data-hotkey="Control+/ Control+c"><span class="prc-SegmentedControl-Content-gnQ4n segmentedControl-content"><div class="prc-SegmentedControl-Text-c5gSh segmentedControl-text" data-text="Code">Code</div></span></button></li><li class="prc-SegmentedControl-Item-7Aq6h"><button aria-current="false" class="prc-SegmentedControl-Button-ojWXD" type="button" style="--separator-color:var(--borderColor-default)" data-hotkey="b,Shift+B,Control+/ Control+b"><span class="prc-SegmentedControl-Content-gnQ4n segmentedControl-content"><div class="prc-SegmentedControl-Text-c5gSh segmentedControl-text" data-text="Blame">Blame</div></span></button></li></ul><button hidden="" data-testid="" data-hotkey-scope="read-only-cursor-text-area" data-hotkey="Control+/ Control+c"></button><button hidden="" data-testid="" data-hotkey-scope="read-only-cursor-text-area" data-hotkey="b,Shift+B,Control+/ Control+b"></button><div class="react-code-size-details-in-header CodeSizeDetails-module__Box--QdxnQ"><div class="text-mono CodeSizeDetails-module__Box_1--_uFDs"><div data-testid="blob-size" class="CodeSizeDetails-module__Truncate_1--er0Uk prc-Truncate-Truncate-A9Wn6" data-inline="true" title="12.4 KB" style="--truncate-max-width:100%"><span>320 lines (263 loc) · 12.4 KB</span></div></div></div><div class="react-code-size-details-in-header"><button type="button" style="--button-color:fg.default" aria-haspopup="true" aria-expanded="false" tabindex="0" aria-label="Code 55% faster with GitHub Copilot" class="prc-Button-ButtonBase-c50BI Button__StyledButtonComponent-sc-vqy3e4-0 gWpYFp" data-loading="false" data-size="small" data-variant="invisible" aria-describedby=":R1qcpal9lab:-loading-announcement" id=":R1qcpal9lab:"><span data-component="buttonContent" data-align="center" class="prc-Button-ButtonContent-HKbr-"><span data-component="leadingVisual" class="prc-Button-Visual-2epfX prc-Button-VisualWrap-Db-eB"><svg aria-hidden="true" focusable="false" class="octicon octicon-copilot" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align:text-bottom"><path d="M7.998 15.035c-4.562 0-7.873-2.914-7.998-3.749V9.338c.085-.628.677-1.686 1.588-2.065.013-.07.024-.143.036-.218.029-.183.06-.384.126-.612-.201-.508-.254-1.084-.254-1.656 0-.87.128-1.769.693-2.484.579-.733 1.494-1.124 2.724-1.261 1.206-.134 2.262.034 2.944.765.05.053.096.108.139.165.044-.057.094-.112.143-.165.682-.731 1.738-.899 2.944-.765 1.23.137 2.145.528 2.724 1.261.566.715.693 1.614.693 2.484 0 .572-.053 1.148-.254 1.656.066.228.098.429.126.612.012.076.024.148.037.218.924.385 1.522 1.471 1.591 2.095v1.872c0 .766-3.351 3.795-8.002 3.795Zm0-1.485c2.28 0 4.584-1.11 5.002-1.433V7.862l-.023-.116c-.49.21-1.075.291-1.727.291-1.146 0-2.059-.327-2.71-.991A3.222 3.222 0 0 1 8 6.303a3.24 3.24 0 0 1-.544.743c-.65.664-1.563.991-2.71.991-.652 0-1.236-.081-1.727-.291l-.023.116v4.255c.419.323 2.722 1.433 5.002 1.433ZM6.762 2.83c-.193-.206-.637-.413-1.682-.297-1.019.113-1.479.404-1.713.7-.247.312-.369.789-.369 1.554 0 .793.129 1.171.308 1.371.162.181.519.379 1.442.379.853 0 1.339-.235 1.638-.54.315-.322.527-.827.617-1.553.117-.935-.037-1.395-.241-1.614Zm4.155-.297c-1.044-.116-1.488.091-1.681.297-.204.219-.359.679-.242 1.614.091.726.303 1.231.618 1.553.299.305.784.54 1.638.54.922 0 1.28-.198 1.442-.379.179-.2.308-.578.308-1.371 0-.765-.123-1.242-.37-1.554-.233-.296-.693-.587-1.713-.7Z"></path><path d="M6.25 9.037a.75.75 0 0 1 .75.75v1.501a.75.75 0 0 1-1.5 0V9.787a.75.75 0 0 1 .75-.75Zm4.25.75v1.501a.75.75 0 0 1-1.5 0V9.787a.75.75 0 0 1 1.5 0Z"></path></svg></span></span></button></div></div><div class="BlobViewHeader-module__Box_3--Kvpex"><button hidden="" data-testid="" data-hotkey="Control+Shift+&gt;" data-hotkey-scope="read-only-cursor-text-area"></button><button hidden="" data-hotkey="Control+Shift+&gt;"></button><button hidden="" data-testid="" data-hotkey="Control+Shift+&lt;" data-hotkey-scope="read-only-cursor-text-area"></button><button hidden="" data-hotkey="Control+Shift+&lt;"></button><div class="react-blob-header-edit-and-raw-actions BlobViewHeader-module__Box_4--vFP89"><div class="prc-ButtonGroup-ButtonGroup-vcMeG"><div><a href="https://github.com/karl-sketch/DAP/raw/refs/heads/main/script.js" data-testid="raw-button" class="prc-Button-ButtonBase-c50BI LinkButton-sc-1v6zkmg-0 iwmTUC BlobViewHeader-module__LinkButton--DMph4" data-loading="false" data-no-visuals="true" data-size="small" data-variant="default" aria-describedby=":R5becpal9lab:-loading-announcement" data-hotkey="Control+/ Control+r"><span data-component="buttonContent" data-align="center" class="prc-Button-ButtonContent-HKbr-"><span data-component="text" class="prc-Button-Label-pTQ3x">Raw</span></span></a></div><div><button data-component="IconButton" type="button" data-testid="copy-raw-button" class="prc-Button-ButtonBase-c50BI IconButton__StyledIconButton-sc-i53dt6-0 prc-Button-IconButton-szpyj" data-loading="false" data-no-visuals="true" data-size="small" data-variant="default" aria-describedby=":R6pbecpal9lab:-loading-announcement" aria-labelledby=":Rpbecpal9lab:" data-hotkey="Control+Shift+C"><svg aria-hidden="true" focusable="false" class="octicon octicon-copy" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align:text-bottom"><path d="M0 6.75C0 5.784.784 5 1.75 5h1.5a.75.75 0 0 1 0 1.5h-1.5a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-1.5a.75.75 0 0 1 1.5 0v1.5A1.75 1.75 0 0 1 9.25 16h-7.5A1.75 1.75 0 0 1 0 14.25Z"></path><path d="M5 1.75C5 .784 5.784 0 6.75 0h7.5C15.216 0 16 .784 16 1.75v7.5A1.75 1.75 0 0 1 14.25 11h-7.5A1.75 1.75 0 0 1 5 9.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z"></path></svg></button><span class="prc-TooltipV2-Tooltip-cYMVY" data-direction="n" aria-hidden="true" id=":Rpbecpal9lab:" popover="auto" style="top: 207.016px; left: 1145.65px;">Copy raw file</span></div><div><button data-component="IconButton" type="button" data-testid="download-raw-button" class="prc-Button-ButtonBase-c50BI IconButton__StyledIconButton-sc-i53dt6-0 gXjFlG prc-Button-IconButton-szpyj" data-loading="false" data-no-visuals="true" data-size="small" data-variant="default" aria-describedby=":R1tbecpal9lab:-loading-announcement" aria-labelledby=":Rdbecpal9lab:" data-hotkey="Control+Shift+S"><svg aria-hidden="true" focusable="false" class="octicon octicon-download" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align:text-bottom"><path d="M2.75 14A1.75 1.75 0 0 1 1 12.25v-2.5a.75.75 0 0 1 1.5 0v2.5c0 .138.112.25.25.25h10.5a.25.25 0 0 0 .25-.25v-2.5a.75.75 0 0 1 1.5 0v2.5A1.75 1.75 0 0 1 13.25 14Z"></path><path d="M7.25 7.689V2a.75.75 0 0 1 1.5 0v5.689l1.97-1.969a.749.749 0 1 1 1.06 1.06l-3.25 3.25a.749.749 0 0 1-1.06 0L4.22 6.78a.749.749 0 1 1 1.06-1.06l1.97 1.969Z"></path></svg></button><span class="prc-TooltipV2-Tooltip-cYMVY" data-direction="n" aria-hidden="true" id=":Rdbecpal9lab:" popover="auto" style="top: 207.016px; left: 1159.3px;">Download raw file</span></div></div><button hidden="" data-testid="raw-button-shortcut" data-hotkey-scope="read-only-cursor-text-area" data-hotkey="Control+/ Control+r"></button><button hidden="" data-testid="copy-raw-button-shortcut" data-hotkey-scope="read-only-cursor-text-area" data-hotkey="Control+Shift+C"></button><button hidden="" data-testid="download-raw-button-shortcut" data-hotkey-scope="read-only-cursor-text-area" data-hotkey="Control+Shift+S"></button><a class="js-github-dev-shortcut d-none prc-Link-Link-85e08" href="https://github.dev/" data-hotkey="., Control+Shift+/"></a><button hidden="" data-testid="" data-hotkey-scope="read-only-cursor-text-area" data-hotkey="., Control+Shift+/"></button><a class="js-github-dev-new-tab-shortcut d-none prc-Link-Link-85e08" href="https://github.dev/" target="_blank" data-hotkey="Shift+.,Shift+&gt;,&gt;"></a><button hidden="" data-testid="" data-hotkey-scope="read-only-cursor-text-area" data-hotkey="Shift+.,Shift+&gt;,&gt;"></button><div class="prc-ButtonGroup-ButtonGroup-vcMeG"><div><a data-component="IconButton" type="button" data-testid="edit-button" class="prc-Button-ButtonBase-c50BI IconButton__StyledIconButton-sc-i53dt6-0 gRAczH BlobViewHeader-module__IconButton_1--MzNlL prc-Button-IconButton-szpyj" data-loading="false" data-no-visuals="true" data-size="small" data-variant="default" aria-describedby=":R1mjecpal9lab:-loading-announcement" aria-labelledby=":R6jecpal9lab:" href="https://github.com/karl-sketch/DAP/edit/main/script.js" data-discover="true" data-hotkey="e,Shift+E"><svg aria-hidden="true" focusable="false" class="octicon octicon-pencil" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align:text-bottom"><path d="M11.013 1.427a1.75 1.75 0 0 1 2.474 0l1.086 1.086a1.75 1.75 0 0 1 0 2.474l-8.61 8.61c-.21.21-.47.364-.756.445l-3.251.93a.75.75 0 0 1-.927-.928l.929-3.25c.081-.286.235-.547.445-.758l8.61-8.61Zm.176 4.823L9.75 4.81l-6.286 6.287a.253.253 0 0 0-.064.108l-.558 1.953 1.953-.558a.253.253 0 0 0 .108-.064Zm1.238-3.763a.25.25 0 0 0-.354 0L10.811 3.75l1.439 1.44 1.263-1.263a.25.25 0 0 0 0-.354Z"></path></svg></a><span class="prc-TooltipV2-Tooltip-cYMVY" data-direction="nw" aria-hidden="true" id=":R6jecpal9lab:" popover="auto" style="top: 207.016px; left: 1059.53px;">Fork this repository and edit the file</span></div><div><button data-component="IconButton" type="button" data-testid="more-edit-button" aria-haspopup="true" aria-expanded="false" tabindex="0" class="prc-Button-ButtonBase-c50BI IconButton__StyledIconButton-sc-i53dt6-0 prc-Button-IconButton-szpyj" data-loading="false" data-no-visuals="true" data-size="small" data-variant="default" aria-describedby=":Rajecpal9lab:-loading-announcement" aria-labelledby=":R7qjecpal9lab:" id=":Rajecpal9lab:"><svg aria-hidden="true" focusable="false" class="octicon octicon-triangle-down" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align:text-bottom"><path d="m4.427 7.427 3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z"></path></svg></button><span class="prc-TooltipV2-Tooltip-cYMVY" data-direction="nw" aria-hidden="true" id=":R7qjecpal9lab:" popover="auto" style="top: 207.016px; left: 1179.88px;">More edit options</span></div></div><button hidden="" data-testid="" data-hotkey="e,Shift+E" data-hotkey-scope="read-only-cursor-text-area"></button></div><button data-component="IconButton" type="button" aria-pressed="false" aria-expanded="false" aria-controls="symbols-pane" data-testid="symbols-button" class="prc-Button-ButtonBase-c50BI IconButton__StyledIconButton-sc-i53dt6-0 BlobViewHeader-module__IconButton_2--KDy6i prc-Button-IconButton-szpyj" data-loading="false" data-no-visuals="true" data-size="small" data-variant="invisible" aria-describedby="symbols-button-loading-announcement" aria-labelledby=":R3ucpal9lab:" id="symbols-button" data-hotkey="Control+i"><svg aria-hidden="true" focusable="false" class="octicon octicon-code-square" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align:text-bottom"><path d="M0 1.75C0 .784.784 0 1.75 0h12.5C15.216 0 16 .784 16 1.75v12.5A1.75 1.75 0 0 1 14.25 16H1.75A1.75 1.75 0 0 1 0 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h12.5a.25.25 0 0 0 .25-.25V1.75a.25.25 0 0 0-.25-.25Zm7.47 3.97a.75.75 0 0 1 1.06 0l2 2a.75.75 0 0 1 0 1.06l-2 2a.749.749 0 0 1-1.275-.326.749.749 0 0 1 .215-.734L10.69 8 9.22 6.53a.75.75 0 0 1 0-1.06ZM6.78 6.53 5.31 8l1.47 1.47a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215l-2-2a.75.75 0 0 1 0-1.06l2-2a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042Z"></path></svg></button><span class="prc-TooltipV2-Tooltip-cYMVY" data-direction="nw" aria-hidden="true" id=":R3ucpal9lab:" popover="auto" style="top: 207.016px; left: 1201.8px;">Open symbols panel</span><div class="react-blob-header-edit-and-raw-actions-combined"><button data-component="IconButton" type="button" title="More file actions" data-testid="more-file-actions-button" aria-haspopup="true" aria-expanded="false" tabindex="0" class="prc-Button-ButtonBase-c50BI IconButton__StyledIconButton-sc-i53dt6-0 js-blob-dropdown-click BlobViewHeader-module__IconButton--uO1fA prc-Button-IconButton-szpyj" data-loading="false" data-no-visuals="true" data-size="small" data-variant="invisible" aria-describedby=":Rkucpal9lab:-loading-announcement" aria-labelledby=":Rfkucpal9lab:" id=":Rkucpal9lab:"><svg aria-hidden="true" focusable="false" class="octicon octicon-kebab-horizontal" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align:text-bottom"><path d="M8 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM1.5 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm13 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"></path></svg></button><span class="prc-TooltipV2-Tooltip-cYMVY" data-direction="nw" aria-hidden="true" id=":Rfkucpal9lab:" popover="auto">Edit and raw actions</span></div></div></div></div><div></div></div><div class="Box-sc-62in7e-0 doYuhf"><section aria-labelledby="file-name-id-wide file-name-id-mobile" class="Box-sc-62in7e-0 hhuNfn"><div class="Box-sc-62in7e-0 hNuvaP"><div id="highlighted-line-menu-positioner" class="position-relative"><div id="copilot-button-positioner" class="Box-sc-62in7e-0 kBkfpQ"><div class="Box-sc-62in7e-0 lnfLer"><div class="Box-sc-62in7e-0 ufhDn"><div class="Box-sc-62in7e-0 eLCWvo"><div aria-hidden="true" data-testid="navigation-cursor" class="Box-sc-62in7e-0 code-navigation-cursor" style="top: 0px; left: 92px;"> </div><button hidden="" data-testid="NavigationCursorEnter" data-hotkey="Control+Enter" data-hotkey-scope="read-only-cursor-text-area"></button><button hidden="" data-testid="NavigationCursorSetHighlightedLine" data-hotkey="Shift+J" data-hotkey-scope="read-only-cursor-text-area"></button><button hidden="" data-testid="NavigationCursorSetHighlightAndExpandMenu" data-hotkey="Alt+Shift+C,Alt+Shift+Ç" data-hotkey-scope="read-only-cursor-text-area"></button><button hidden="" data-testid="NavigationCursorPageDown" data-hotkey="PageDown" data-hotkey-scope="read-only-cursor-text-area"></button><button hidden="" data-testid="NavigationCursorPageUp" data-hotkey="PageUp" data-hotkey-scope="read-only-cursor-text-area"></button><button hidden="" data-testid="" data-hotkey="/" data-hotkey-scope="read-only-cursor-text-area"></button></div></div><textarea id="read-only-cursor-text-area" data-testid="read-only-cursor-text-area" aria-label="file content" aria-readonly="true" inputmode="none" tabindex="0" aria-multiline="true" aria-haspopup="false" data-gramm="false" data-gramm_editor="false" data-enable-grammarly="false" spellcheck="false" autocorrect="off" autocapitalize="off" autocomplete="off" data-ms-editor="false" class="react-blob-textarea react-blob-print-hide" style="resize: none; margin-top: -2px; padding-left: 92px; padding-right: 70px; width: 100%; background-color: unset; box-sizing: border-box; color: transparent; position: absolute; border: none; tab-size: 4; outline: none; overflow: auto hidden; height: 6420px; font-size: 12px; line-height: 20px; overflow-wrap: normal; overscroll-behavior-x: none; white-space: pre; z-index: 1;">const USERS_KEY = 'device_profiler_users';
const DEVICES_KEY = 'device_profiler_devices';
const CURRENT_USER_KEY = 'device_profiler_current_user';


let currentUser = null;
let editingDeviceId = null;


document.addEventListener('DOMContentLoaded', () =&gt; {
    currentUser = JSON.parse(localStorage.getItem(CURRENT_USER_KEY));
    
    if (currentUser) {
        showDashboard();
    } else {
        showAuth();
    }

    setupEventListeners();
});


function setupEventListeners() {
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('registerForm').addEventListener('submit', handleRegister);
    document.getElementById('deviceForm').addEventListener('submit', handleDeviceSubmit);
}


function switchTab(tab) {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const tabs = document.querySelectorAll('.tab-btn');

    tabs.forEach(t =&gt; t.classList.remove('active'));

    if (tab === 'login') {
        loginForm.style.display = 'block';
        registerForm.style.display = 'none';
        tabs[0].classList.add('active');
    } else {
        loginForm.style.display = 'none';
        registerForm.style.display = 'block';
        tabs[1].classList.add('active');
    }
}


function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    const users = getUsers();
    const user = users.find(u =&gt; u.email === email &amp;&amp; u.password === password);

    if (user) {
        currentUser = user;
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
        showToast('Welcome back!');
        showDashboard();
    } else {
        showToast('Invalid email or password', true);
    }
}

function handleRegister(e) {
    e.preventDefault();
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (password !== confirmPassword) {
        showToast("Passwords don't match", true);
        return;
    }

    if (password.length &lt; 8) {
        showToast('Password must be at least 8 characters', true);
        return;
    }

    const users = getUsers();
    if (users.find(u =&gt; u.email === email)) {
        showToast('User already exists', true);
        return;
    }

    const newUser = {
        id: Date.now().toString(),
        email,
        password,
        createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    
    currentUser = newUser;
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));
    
    showToast('Account created successfully!');
    showDashboard();
}

function logout() {
    currentUser = null;
    localStorage.removeItem(CURRENT_USER_KEY);
    showToast('Logged out successfully');
    showAuth();
}


function showAuth() {
    document.getElementById('authScreen').style.display = 'block';
    document.getElementById('dashboardScreen').style.display = 'none';
}

function showDashboard() {
    document.getElementById('authScreen').style.display = 'none';
    document.getElementById('dashboardScreen').style.display = 'block';
    document.getElementById('userEmail').textContent = currentUser.email;
    loadDevices();
}


function loadDevices() {
    const devices = getUserDevices();
    const tableBody = document.getElementById('deviceTableBody');
    const emptyState = document.getElementById('emptyState');
    const deviceTable = document.getElementById('deviceTable');
    const deviceCount = document.getElementById('deviceCount');

    deviceCount.textContent = `${devices.length} device${devices.length !== 1 ? 's' : ''} registered`;

    if (devices.length === 0) {
        emptyState.style.display = 'block';
        deviceTable.style.display = 'none';
        return;
    }

    emptyState.style.display = 'none';
    deviceTable.style.display = 'block';

    tableBody.innerHTML = devices.map(device =&gt; `
        &lt;tr&gt;
            &lt;td&gt;
                &lt;div class="device-icon"&gt;
                    ${getDeviceIcon(device.type)}
                    ${device.name}
                &lt;/div&gt;
            &lt;/td&gt;
            &lt;td&gt;${device.type}&lt;/td&gt;
            &lt;td&gt;&lt;span class="status-badge status-${device.status.toLowerCase().replace(' ', '-')}"&gt;${device.status}&lt;/span&gt;&lt;/td&gt;
            &lt;td&gt;${device.assignedUser}&lt;/td&gt;
            &lt;td&gt;${new Date(device.lastActiveDate).toLocaleDateString()}&lt;/td&gt;
            &lt;td&gt;
                &lt;div class="action-btns"&gt;
                    &lt;button class="icon-btn" onclick="editDevice('${device.id}')"&gt;
                        &lt;svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"&gt;
                            &lt;path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"&gt;&lt;/path&gt;
                            &lt;path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"&gt;&lt;/path&gt;
                        &lt;/svg&gt;
                    &lt;/button&gt;
                    &lt;button class="icon-btn delete" onclick="openDeleteDialog('${device.id}', '${device.name}')"&gt;
                        &lt;svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"&gt;
                            &lt;polyline points="3 6 5 6 21 6"&gt;&lt;/polyline&gt;
                            &lt;path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"&gt;&lt;/path&gt;
                        &lt;/svg&gt;
                    &lt;/button&gt;
                &lt;/div&gt;
            &lt;/td&gt;
        &lt;/tr&gt;
    `).join('');
}

function getDeviceIcon(type) {
    const icons = {
        'Laptop': '&lt;svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"&gt;&lt;rect x="2" y="3" width="20" height="14" rx="2" ry="2"&gt;&lt;/rect&gt;&lt;line x1="8" y1="21" x2="16" y2="21"&gt;&lt;/line&gt;&lt;line x1="12" y1="17" x2="12" y2="21"&gt;&lt;/line&gt;&lt;/svg&gt;',
        'Desktop': '&lt;svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"&gt;&lt;rect x="2" y="3" width="20" height="14" rx="2" ry="2"&gt;&lt;/rect&gt;&lt;line x1="8" y1="21" x2="16" y2="21"&gt;&lt;/line&gt;&lt;line x1="12" y1="17" x2="12" y2="21"&gt;&lt;/line&gt;&lt;/svg&gt;',
        'Phone': '&lt;svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"&gt;&lt;rect x="5" y="2" width="14" height="20" rx="2" ry="2"&gt;&lt;/rect&gt;&lt;line x1="12" y1="18" x2="12.01" y2="18"&gt;&lt;/line&gt;&lt;/svg&gt;',
        'Tablet': '&lt;svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"&gt;&lt;rect x="4" y="2" width="16" height="20" rx="2" ry="2"&gt;&lt;/rect&gt;&lt;line x1="12" y1="18" x2="12.01" y2="18"&gt;&lt;/line&gt;&lt;/svg&gt;',
        'Router': '&lt;svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"&gt;&lt;rect x="2" y="8" width="20" height="8" rx="2" ry="2"&gt;&lt;/rect&gt;&lt;line x1="12" y1="16" x2="12" y2="20"&gt;&lt;/line&gt;&lt;circle cx="7.5" cy="12" r="0.8"&gt;&lt;/circle&gt;&lt;circle cx="12" cy="12" r="0.8"&gt;&lt;/circle&gt;&lt;circle cx="16.5" cy="12" r="0.8"&gt;&lt;/circle&gt;&lt;path d="M8 6c2-2 6-2 8 0" /&gt;&lt;/svg&gt;',
        'Hardware': '&lt;svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"&gt;&lt;rect x="6" y="6" width="12" height="12" rx="2" ry="2"&gt;&lt;/rect&gt;&lt;line x1="9" y1="3" x2="9" y2="6"&gt;&lt;/line&gt;&lt;line x1="15" y1="3" x2="15" y2="6"&gt;&lt;/line&gt;&lt;line x1="9" y1="18" x2="9" y2="21"&gt;&lt;/line&gt;&lt;line x1="15" y1="18" x2="15" y2="21"&gt;&lt;/line&gt;&lt;line x1="3" y1="9" x2="6" y2="9"&gt;&lt;/line&gt;&lt;line x1="3" y1="15" x2="6" y2="15"&gt;&lt;/line&gt;&lt;line x1="18" y1="9" x2="21" y2="9"&gt;&lt;/line&gt;&lt;line x1="18" y1="15" x2="21" y2="15"&gt;&lt;/line&gt;&lt;path d="M8 8h8v8H8z" /&gt;&lt;/svg&gt;',
        'Software': '&lt;svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"&gt;&lt;path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"&gt;&lt;/path&gt;&lt;path d="M14 2v6h6"&gt;&lt;/path&gt;&lt;polyline points="9 13 7 11 9 9"&gt;&lt;/polyline&gt;&lt;polyline points="15 13 17 11 15 9"&gt;&lt;/polyline&gt;&lt;/svg&gt;',
        'Other': '&lt;svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"&gt;&lt;rect x="2" y="3" width="20" height="14" rx="2" ry="2"&gt;&lt;/rect&gt;&lt;/svg&gt;'
    };
    return icons[type] || icons['Other'];
}

function openAddDevice() {
    editingDeviceId = null;
    document.getElementById('dialogTitle').textContent = 'Add New Device';
    document.getElementById('saveBtn').textContent = 'Add Device';
    document.getElementById('deviceForm').reset();
    document.getElementById('lastActiveDate').value = new Date().toISOString().split('T')[0];
    document.getElementById('deviceDialog').style.display = 'flex';
}

function editDevice(id) {
    const devices = getAllDevices();
    const device = devices.find(d =&gt; d.id === id);
    
    if (device) {
        editingDeviceId = id;
        document.getElementById('dialogTitle').textContent = 'Edit Device';
        document.getElementById('saveBtn').textContent = 'Save Changes';
        document.getElementById('deviceName').value = device.name;
        document.getElementById('deviceType').value = device.type;
        document.getElementById('deviceStatus').value = device.status;
        document.getElementById('assignedUser').value = device.assignedUser;
        document.getElementById('lastActiveDate').value = device.lastActiveDate;
        document.getElementById('deviceDialog').style.display = 'flex';
    }
}

function handleDeviceSubmit(e) {
    e.preventDefault();
    
    const deviceData = {
        name: document.getElementById('deviceName').value,
        type: document.getElementById('deviceType').value,
        status: document.getElementById('deviceStatus').value,
        assignedUser: document.getElementById('assignedUser').value,
        lastActiveDate: document.getElementById('lastActiveDate').value,
    };

    if (editingDeviceId) {
        updateDevice(editingDeviceId, deviceData);
        showToast('Device updated successfully');
    } else {
        addDevice(deviceData);
        showToast('Device added successfully');
    }

    closeDeviceDialog();
    loadDevices();
}

function closeDeviceDialog() {
    document.getElementById('deviceDialog').style.display = 'none';
    editingDeviceId = null;
}

let deleteDeviceId = null;

function openDeleteDialog(id, name) {
    deleteDeviceId = id;
    document.getElementById('deleteDeviceName').textContent = name;
    document.getElementById('deleteDialog').style.display = 'flex';
}

function closeDeleteDialog() {
    document.getElementById('deleteDialog').style.display = 'none';
    deleteDeviceId = null;
}

function confirmDelete() {
    if (deleteDeviceId) {
        deleteDevice(deleteDeviceId);
        showToast('Device deleted successfully');
        loadDevices();
        closeDeleteDialog();
    }
}


function getUsers() {
    const data = localStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : [];
}

function getAllDevices() {
    const data = localStorage.getItem(DEVICES_KEY);
    return data ? JSON.parse(data) : [];
}

function getUserDevices() {
    if (!currentUser) return [];
    const allDevices = getAllDevices();
    return allDevices.filter(d =&gt; d.userId === currentUser.id);
}

function addDevice(deviceData) {
    const allDevices = getAllDevices();
    const newDevice = {
        id: Date.now().toString(),
        ...deviceData,
        userId: currentUser.id
    };
    allDevices.push(newDevice);
    localStorage.setItem(DEVICES_KEY, JSON.stringify(allDevices));
}

function updateDevice(id, updates) {
    const allDevices = getAllDevices();
    const index = allDevices.findIndex(d =&gt; d.id === id);
    if (index !== -1) {
        allDevices[index] = { ...allDevices[index], ...updates };
        localStorage.setItem(DEVICES_KEY, JSON.stringify(allDevices));
    }
}

function deleteDevice(id) {
    const allDevices = getAllDevices();
    const filtered = allDevices.filter(d =&gt; d.id !== id);
    localStorage.setItem(DEVICES_KEY, JSON.stringify(filtered));
}


function showToast(message, isError = false) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.style.background = isError ? '#ef4444' : '#1e293b';
    toast.classList.add('show');
    
    setTimeout(() =&gt; {
        toast.classList.remove('show');
    }, 3000);
}</textarea><button hidden="" data-testid="" data-hotkey="Alt+F1,Control+Alt+˙,Control+Alt+h" data-hotkey-scope="read-only-cursor-text-area"></button><div class="Box-sc-62in7e-0 cZXDgG"><div tabindex="0" class="Box-sc-62in7e-0 cUUYDl"><div class="Box-sc-62in7e-0 cIrJAV react-code-file-contents" role="presentation" aria-hidden="true" data-tab-size="4" data-paste-markdown-skip="true" data-hpc="true"><div class="react-line-numbers-no-virtualization" style="pointer-events: auto; position: relative; z-index: 2;"><div class="react-no-virtualization-wrapper-lines"><div data-line-number="1" class="react-line-number react-code-text" style="padding-right: 16px;">1</div><div data-line-number="2" class="react-line-number react-code-text" style="padding-right: 16px;">2</div><div data-line-number="3" class="react-line-number react-code-text" style="padding-right: 16px;">3</div><div data-line-number="4" class="react-line-number react-code-text" style="padding-right: 16px;">4</div><div data-line-number="5" class="react-line-number react-code-text" style="padding-right: 16px;">5</div><div data-line-number="6" class="react-line-number react-code-text" style="padding-right: 16px;">6</div><div data-line-number="7" class="react-line-number react-code-text" style="padding-right: 16px;">7</div><div data-line-number="8" class="react-line-number react-code-text" style="padding-right: 16px;">8</div><div data-line-number="9" class="react-line-number react-code-text" style="padding-right: 16px;">9</div><div data-line-number="10" class="react-line-number react-code-text" style="padding-right: 16px;">10</div><div data-line-number="11" class="react-line-number react-code-text" style="padding-right: 16px;">11</div><div data-line-number="12" class="react-line-number react-code-text" style="padding-right: 16px;">12</div><div data-line-number="13" class="react-line-number react-code-text" style="padding-right: 16px;">13</div><div data-line-number="14" class="react-line-number react-code-text" style="padding-right: 16px;">14</div><div data-line-number="15" class="react-line-number react-code-text" style="padding-right: 16px;">15</div><div data-line-number="16" class="react-line-number react-code-text" style="padding-right: 16px;">16</div><div data-line-number="17" class="react-line-number react-code-text" style="padding-right: 16px;">17</div><div data-line-number="18" class="react-line-number react-code-text" style="padding-right: 16px;">18</div><div data-line-number="19" class="react-line-number react-code-text" style="padding-right: 16px;">19</div><div data-line-number="20" class="react-line-number react-code-text" style="padding-right: 16px;">20</div><div data-line-number="21" class="react-line-number react-code-text" style="padding-right: 16px;">21</div><div data-line-number="22" class="react-line-number react-code-text" style="padding-right: 16px;">22</div><div data-line-number="23" class="react-line-number react-code-text" style="padding-right: 16px;">23<span class="Box-sc-62in7e-0 gTgIBo"><div aria-label="Collapse code section" role="button" class="Box-sc-62in7e-0 bzYYiL"><svg aria-hidden="true" focusable="false" class="octicon octicon-chevron-down" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align: text-bottom;"><path d="M12.78 5.22a.749.749 0 0 1 0 1.06l-4.25 4.25a.749.749 0 0 1-1.06 0L3.22 6.28a.749.749 0 1 1 1.06-1.06L8 8.939l3.72-3.719a.749.749 0 0 1 1.06 0Z"></path></svg></div></span></div><div data-line-number="24" class="child-of-line-22  react-line-number react-code-text" style="padding-right: 16px;">24</div><div data-line-number="25" class="child-of-line-22  react-line-number react-code-text" style="padding-right: 16px;">25</div><div data-line-number="26" class="child-of-line-22  react-line-number react-code-text" style="padding-right: 16px;">26</div><div data-line-number="27" class="react-line-number react-code-text" style="padding-right: 16px;">27</div><div data-line-number="28" class="react-line-number react-code-text" style="padding-right: 16px;">28</div><div data-line-number="29" class="react-line-number react-code-text" style="padding-right: 16px;">29</div><div data-line-number="30" class="react-line-number react-code-text" style="padding-right: 16px;">30<span class="Box-sc-62in7e-0 gTgIBo"><div aria-label="Collapse code section" role="button" class="Box-sc-62in7e-0 bzYYiL"><svg aria-hidden="true" focusable="false" class="octicon octicon-chevron-down" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align: text-bottom;"><path d="M12.78 5.22a.749.749 0 0 1 0 1.06l-4.25 4.25a.749.749 0 0 1-1.06 0L3.22 6.28a.749.749 0 1 1 1.06-1.06L8 8.939l3.72-3.719a.749.749 0 0 1 1.06 0Z"></path></svg></div></span></div><div data-line-number="31" class="child-of-line-29  react-line-number react-code-text" style="padding-right: 16px;">31</div><div data-line-number="32" class="child-of-line-29  react-line-number react-code-text" style="padding-right: 16px;">32</div><div data-line-number="33" class="child-of-line-29  react-line-number react-code-text" style="padding-right: 16px;">33</div><div data-line-number="34" class="child-of-line-29  react-line-number react-code-text" style="padding-right: 16px;">34</div><div data-line-number="35" class="child-of-line-29  react-line-number react-code-text" style="padding-right: 16px;">35</div><div data-line-number="36" class="child-of-line-29  react-line-number react-code-text" style="padding-right: 16px;">36</div><div data-line-number="37" class="child-of-line-29  react-line-number react-code-text" style="padding-right: 16px;">37</div><div data-line-number="38" class="child-of-line-29  react-line-number react-code-text" style="padding-right: 16px;">38</div><div data-line-number="39" class="child-of-line-29  react-line-number react-code-text" style="padding-right: 16px;">39</div><div data-line-number="40" class="child-of-line-29  react-line-number react-code-text" style="padding-right: 16px;">40</div><div data-line-number="41" class="child-of-line-29  react-line-number react-code-text" style="padding-right: 16px;">41</div><div data-line-number="42" class="child-of-line-29  react-line-number react-code-text" style="padding-right: 16px;">42</div><div data-line-number="43" class="child-of-line-29  react-line-number react-code-text" style="padding-right: 16px;">43</div><div data-line-number="44" class="child-of-line-29  react-line-number react-code-text" style="padding-right: 16px;">44</div><div data-line-number="45" class="child-of-line-29  react-line-number react-code-text" style="padding-right: 16px;">45</div><div data-line-number="46" class="react-line-number react-code-text" style="padding-right: 16px;">46</div><div data-line-number="47" class="react-line-number react-code-text" style="padding-right: 16px;">47</div><div data-line-number="48" class="react-line-number react-code-text" style="padding-right: 16px;">48</div><div data-line-number="49" class="react-line-number react-code-text" style="padding-right: 16px;">49<span class="Box-sc-62in7e-0 gTgIBo"><div aria-label="Collapse code section" role="button" class="Box-sc-62in7e-0 bzYYiL"><svg aria-hidden="true" focusable="false" class="octicon octicon-chevron-down" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align: text-bottom;"><path d="M12.78 5.22a.749.749 0 0 1 0 1.06l-4.25 4.25a.749.749 0 0 1-1.06 0L3.22 6.28a.749.749 0 1 1 1.06-1.06L8 8.939l3.72-3.719a.749.749 0 0 1 1.06 0Z"></path></svg></div></span></div><div data-line-number="50" class="child-of-line-48  react-line-number react-code-text" style="padding-right: 16px;">50</div><div data-line-number="51" class="child-of-line-48  react-line-number react-code-text" style="padding-right: 16px;">51</div><div data-line-number="52" class="child-of-line-48  react-line-number react-code-text" style="padding-right: 16px;">52</div><div data-line-number="53" class="child-of-line-48  react-line-number react-code-text" style="padding-right: 16px;">53</div><div data-line-number="54" class="child-of-line-48  react-line-number react-code-text" style="padding-right: 16px;">54</div><div data-line-number="55" class="child-of-line-48  react-line-number react-code-text" style="padding-right: 16px;">55</div><div data-line-number="56" class="child-of-line-48  react-line-number react-code-text" style="padding-right: 16px;">56</div><div data-line-number="57" class="child-of-line-48  react-line-number react-code-text" style="padding-right: 16px;">57</div><div data-line-number="58" class="child-of-line-48  react-line-number react-code-text" style="padding-right: 16px;">58</div><div data-line-number="59" class="child-of-line-48  react-line-number react-code-text" style="padding-right: 16px;">59</div><div data-line-number="60" class="child-of-line-48  react-line-number react-code-text" style="padding-right: 16px;">60</div></div><div class="react-no-virtualization-wrapper-lines"><div data-line-number="61" class="child-of-line-48  react-line-number react-code-text" style="padding-right: 16px;">61</div><div data-line-number="62" class="child-of-line-48  react-line-number react-code-text" style="padding-right: 16px;">62</div><div data-line-number="63" class="child-of-line-48  react-line-number react-code-text" style="padding-right: 16px;">63</div><div data-line-number="64" class="child-of-line-48  react-line-number react-code-text" style="padding-right: 16px;">64</div><div data-line-number="65" class="react-line-number react-code-text" style="padding-right: 16px;">65</div><div data-line-number="66" class="react-line-number react-code-text" style="padding-right: 16px;">66</div><div data-line-number="67" class="react-line-number react-code-text" style="padding-right: 16px;">67<span class="Box-sc-62in7e-0 gTgIBo"><div aria-label="Collapse code section" role="button" class="Box-sc-62in7e-0 bzYYiL"><svg aria-hidden="true" focusable="false" class="octicon octicon-chevron-down" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align: text-bottom;"><path d="M12.78 5.22a.749.749 0 0 1 0 1.06l-4.25 4.25a.749.749 0 0 1-1.06 0L3.22 6.28a.749.749 0 1 1 1.06-1.06L8 8.939l3.72-3.719a.749.749 0 0 1 1.06 0Z"></path></svg></div></span></div><div data-line-number="68" class="child-of-line-66  react-line-number react-code-text" style="padding-right: 16px;">68</div><div data-line-number="69" class="child-of-line-66  react-line-number react-code-text" style="padding-right: 16px;">69</div><div data-line-number="70" class="child-of-line-66  react-line-number react-code-text" style="padding-right: 16px;">70</div><div data-line-number="71" class="child-of-line-66  react-line-number react-code-text" style="padding-right: 16px;">71</div><div data-line-number="72" class="child-of-line-66  react-line-number react-code-text" style="padding-right: 16px;">72</div><div data-line-number="73" class="child-of-line-66  react-line-number react-code-text" style="padding-right: 16px;">73</div><div data-line-number="74" class="child-of-line-66  react-line-number react-code-text" style="padding-right: 16px;">74</div><div data-line-number="75" class="child-of-line-66  react-line-number react-code-text" style="padding-right: 16px;">75</div><div data-line-number="76" class="child-of-line-66  react-line-number react-code-text" style="padding-right: 16px;">76</div><div data-line-number="77" class="child-of-line-66  react-line-number react-code-text" style="padding-right: 16px;">77</div><div data-line-number="78" class="child-of-line-66  react-line-number react-code-text" style="padding-right: 16px;">78</div><div data-line-number="79" class="child-of-line-66  react-line-number react-code-text" style="padding-right: 16px;">79</div><div data-line-number="80" class="child-of-line-66  react-line-number react-code-text" style="padding-right: 16px;">80</div><div data-line-number="81" class="child-of-line-66  react-line-number react-code-text" style="padding-right: 16px;">81</div><div data-line-number="82" class="child-of-line-66  react-line-number react-code-text" style="padding-right: 16px;">82</div><div data-line-number="83" class="child-of-line-66  react-line-number react-code-text" style="padding-right: 16px;">83</div><div data-line-number="84" class="child-of-line-66  react-line-number react-code-text" style="padding-right: 16px;">84</div><div data-line-number="85" class="child-of-line-66  react-line-number react-code-text" style="padding-right: 16px;">85</div><div data-line-number="86" class="child-of-line-66  react-line-number react-code-text" style="padding-right: 16px;">86</div><div data-line-number="87" class="child-of-line-66  react-line-number react-code-text" style="padding-right: 16px;">87</div><div data-line-number="88" class="child-of-line-66  react-line-number react-code-text" style="padding-right: 16px;">88</div><div data-line-number="89" class="child-of-line-66  react-line-number react-code-text" style="padding-right: 16px;">89</div><div data-line-number="90" class="child-of-line-66  react-line-number react-code-text" style="padding-right: 16px;">90</div><div data-line-number="91" class="child-of-line-66  react-line-number react-code-text" style="padding-right: 16px;">91</div><div data-line-number="92" class="child-of-line-66  react-line-number react-code-text" style="padding-right: 16px;">92</div><div data-line-number="93" class="child-of-line-66  react-line-number react-code-text" style="padding-right: 16px;">93</div><div data-line-number="94" class="child-of-line-66  react-line-number react-code-text" style="padding-right: 16px;">94</div><div data-line-number="95" class="child-of-line-66  react-line-number react-code-text" style="padding-right: 16px;">95</div><div data-line-number="96" class="child-of-line-66  react-line-number react-code-text" style="padding-right: 16px;">96</div><div data-line-number="97" class="child-of-line-66  react-line-number react-code-text" style="padding-right: 16px;">97</div><div data-line-number="98" class="child-of-line-66  react-line-number react-code-text" style="padding-right: 16px;">98</div><div data-line-number="99" class="child-of-line-66  react-line-number react-code-text" style="padding-right: 16px;">99</div><div data-line-number="100" class="child-of-line-66  react-line-number react-code-text" style="padding-right: 16px;">100</div><div data-line-number="101" class="child-of-line-66  react-line-number react-code-text" style="padding-right: 16px;">101</div><div data-line-number="102" class="child-of-line-66  react-line-number react-code-text" style="padding-right: 16px;">102</div><div data-line-number="103" class="child-of-line-66  react-line-number react-code-text" style="padding-right: 16px;">103</div><div data-line-number="104" class="react-line-number react-code-text" style="padding-right: 16px;">104</div><div data-line-number="105" class="react-line-number react-code-text" style="padding-right: 16px;">105</div><div data-line-number="106" class="react-line-number react-code-text" style="padding-right: 16px;">106<span class="Box-sc-62in7e-0 gTgIBo"><div aria-label="Collapse code section" role="button" class="Box-sc-62in7e-0 bzYYiL"><svg aria-hidden="true" focusable="false" class="octicon octicon-chevron-down" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align: text-bottom;"><path d="M12.78 5.22a.749.749 0 0 1 0 1.06l-4.25 4.25a.749.749 0 0 1-1.06 0L3.22 6.28a.749.749 0 1 1 1.06-1.06L8 8.939l3.72-3.719a.749.749 0 0 1 1.06 0Z"></path></svg></div></span></div><div data-line-number="107" class="child-of-line-105  react-line-number react-code-text" style="padding-right: 16px;">107</div><div data-line-number="108" class="child-of-line-105  react-line-number react-code-text" style="padding-right: 16px;">108</div><div data-line-number="109" class="child-of-line-105  react-line-number react-code-text" style="padding-right: 16px;">109</div><div data-line-number="110" class="child-of-line-105  react-line-number react-code-text" style="padding-right: 16px;">110</div><div data-line-number="111" class="react-line-number react-code-text" style="padding-right: 16px;">111</div><div data-line-number="112" class="react-line-number react-code-text" style="padding-right: 16px;">112</div><div data-line-number="113" class="react-line-number react-code-text" style="padding-right: 16px;">113</div><div data-line-number="114" class="react-line-number react-code-text" style="padding-right: 16px;">114</div><div data-line-number="115" class="react-line-number react-code-text" style="padding-right: 16px;">115</div><div data-line-number="116" class="react-line-number react-code-text" style="padding-right: 16px;">116</div><div data-line-number="117" class="react-line-number react-code-text" style="padding-right: 16px;">117</div><div data-line-number="118" class="react-line-number react-code-text" style="padding-right: 16px;">118</div><div data-line-number="119" class="react-line-number react-code-text" style="padding-right: 16px;">119<span class="Box-sc-62in7e-0 gTgIBo"><div aria-label="Collapse code section" role="button" class="Box-sc-62in7e-0 bzYYiL"><svg aria-hidden="true" focusable="false" class="octicon octicon-chevron-down" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align: text-bottom;"><path d="M12.78 5.22a.749.749 0 0 1 0 1.06l-4.25 4.25a.749.749 0 0 1-1.06 0L3.22 6.28a.749.749 0 1 1 1.06-1.06L8 8.939l3.72-3.719a.749.749 0 0 1 1.06 0Z"></path></svg></div></span></div><div data-line-number="120" class="child-of-line-118  react-line-number react-code-text" style="padding-right: 16px;">120</div></div><div class="react-no-virtualization-wrapper-lines"><div data-line-number="121" class="child-of-line-118  react-line-number react-code-text" style="padding-right: 16px;">121</div><div data-line-number="122" class="child-of-line-118  react-line-number react-code-text" style="padding-right: 16px;">122</div><div data-line-number="123" class="child-of-line-118  react-line-number react-code-text" style="padding-right: 16px;">123</div><div data-line-number="124" class="react-line-number react-code-text" style="padding-right: 16px;">124</div><div data-line-number="125" class="react-line-number react-code-text" style="padding-right: 16px;">125</div><div data-line-number="126" class="react-line-number react-code-text" style="padding-right: 16px;">126</div><div data-line-number="127" class="react-line-number react-code-text" style="padding-right: 16px;">127<span class="Box-sc-62in7e-0 gTgIBo"><div aria-label="Collapse code section" role="button" class="Box-sc-62in7e-0 bzYYiL"><svg aria-hidden="true" focusable="false" class="octicon octicon-chevron-down" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align: text-bottom;"><path d="M12.78 5.22a.749.749 0 0 1 0 1.06l-4.25 4.25a.749.749 0 0 1-1.06 0L3.22 6.28a.749.749 0 1 1 1.06-1.06L8 8.939l3.72-3.719a.749.749 0 0 1 1.06 0Z"></path></svg></div></span></div><div data-line-number="128" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">128</div><div data-line-number="129" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">129</div><div data-line-number="130" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">130</div><div data-line-number="131" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">131</div><div data-line-number="132" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">132</div><div data-line-number="133" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">133</div><div data-line-number="134" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">134</div><div data-line-number="135" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">135</div><div data-line-number="136" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">136</div><div data-line-number="137" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">137</div><div data-line-number="138" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">138</div><div data-line-number="139" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">139</div><div data-line-number="140" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">140</div><div data-line-number="141" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">141</div><div data-line-number="142" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">142</div><div data-line-number="143" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">143</div><div data-line-number="144" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">144</div><div data-line-number="145" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">145</div><div data-line-number="146" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">146</div><div data-line-number="147" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">147</div><div data-line-number="148" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">148</div><div data-line-number="149" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">149</div><div data-line-number="150" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">150</div><div data-line-number="151" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">151</div><div data-line-number="152" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">152</div><div data-line-number="153" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">153</div><div data-line-number="154" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">154</div><div data-line-number="155" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">155</div><div data-line-number="156" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">156</div><div data-line-number="157" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">157</div><div data-line-number="158" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">158</div><div data-line-number="159" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">159</div><div data-line-number="160" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">160</div><div data-line-number="161" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">161</div><div data-line-number="162" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">162</div><div data-line-number="163" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">163</div><div data-line-number="164" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">164</div><div data-line-number="165" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">165</div><div data-line-number="166" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">166</div><div data-line-number="167" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">167</div><div data-line-number="168" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">168</div><div data-line-number="169" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">169</div><div data-line-number="170" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">170</div><div data-line-number="171" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">171</div><div data-line-number="172" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">172</div><div data-line-number="173" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">173</div><div data-line-number="174" class="child-of-line-126  react-line-number react-code-text" style="padding-right: 16px;">174</div><div data-line-number="175" class="react-line-number react-code-text" style="padding-right: 16px;">175</div><div data-line-number="176" class="react-line-number react-code-text" style="padding-right: 16px;">176</div><div data-line-number="177" class="react-line-number react-code-text" style="padding-right: 16px;">177<span class="Box-sc-62in7e-0 gTgIBo"><div aria-label="Collapse code section" role="button" class="Box-sc-62in7e-0 bzYYiL"><svg aria-hidden="true" focusable="false" class="octicon octicon-chevron-down" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align: text-bottom;"><path d="M12.78 5.22a.749.749 0 0 1 0 1.06l-4.25 4.25a.749.749 0 0 1-1.06 0L3.22 6.28a.749.749 0 1 1 1.06-1.06L8 8.939l3.72-3.719a.749.749 0 0 1 1.06 0Z"></path></svg></div></span></div><div data-line-number="178" class="child-of-line-176  react-line-number react-code-text" style="padding-right: 16px;">178</div><div data-line-number="179" class="child-of-line-176  react-line-number react-code-text" style="padding-right: 16px;">179</div><div data-line-number="180" class="child-of-line-176  react-line-number react-code-text" style="padding-right: 16px;">180</div></div><div class="react-no-virtualization-wrapper-lines"><div data-line-number="181" class="child-of-line-176  react-line-number react-code-text" style="padding-right: 16px;">181</div><div data-line-number="182" class="child-of-line-176  react-line-number react-code-text" style="padding-right: 16px;">182</div><div data-line-number="183" class="child-of-line-176  react-line-number react-code-text" style="padding-right: 16px;">183</div><div data-line-number="184" class="child-of-line-176  react-line-number react-code-text" style="padding-right: 16px;">184</div><div data-line-number="185" class="child-of-line-176  react-line-number react-code-text" style="padding-right: 16px;">185</div><div data-line-number="186" class="child-of-line-176  react-line-number react-code-text" style="padding-right: 16px;">186</div><div data-line-number="187" class="child-of-line-176  react-line-number react-code-text" style="padding-right: 16px;">187</div><div data-line-number="188" class="child-of-line-176  react-line-number react-code-text" style="padding-right: 16px;">188</div><div data-line-number="189" class="react-line-number react-code-text" style="padding-right: 16px;">189</div><div data-line-number="190" class="react-line-number react-code-text" style="padding-right: 16px;">190</div><div data-line-number="191" class="react-line-number react-code-text" style="padding-right: 16px;">191<span class="Box-sc-62in7e-0 gTgIBo"><div aria-label="Collapse code section" role="button" class="Box-sc-62in7e-0 bzYYiL"><svg aria-hidden="true" focusable="false" class="octicon octicon-chevron-down" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align: text-bottom;"><path d="M12.78 5.22a.749.749 0 0 1 0 1.06l-4.25 4.25a.749.749 0 0 1-1.06 0L3.22 6.28a.749.749 0 1 1 1.06-1.06L8 8.939l3.72-3.719a.749.749 0 0 1 1.06 0Z"></path></svg></div></span></div><div data-line-number="192" class="child-of-line-190  react-line-number react-code-text" style="padding-right: 16px;">192</div><div data-line-number="193" class="child-of-line-190  react-line-number react-code-text" style="padding-right: 16px;">193</div><div data-line-number="194" class="child-of-line-190  react-line-number react-code-text" style="padding-right: 16px;">194</div><div data-line-number="195" class="child-of-line-190  react-line-number react-code-text" style="padding-right: 16px;">195</div><div data-line-number="196" class="child-of-line-190  react-line-number react-code-text" style="padding-right: 16px;">196</div><div data-line-number="197" class="child-of-line-190  react-line-number react-code-text" style="padding-right: 16px;">197</div><div data-line-number="198" class="react-line-number react-code-text" style="padding-right: 16px;">198</div><div data-line-number="199" class="react-line-number react-code-text" style="padding-right: 16px;">199</div><div data-line-number="200" class="react-line-number react-code-text" style="padding-right: 16px;">200<span class="Box-sc-62in7e-0 gTgIBo"><div aria-label="Collapse code section" role="button" class="Box-sc-62in7e-0 bzYYiL"><svg aria-hidden="true" focusable="false" class="octicon octicon-chevron-down" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align: text-bottom;"><path d="M12.78 5.22a.749.749 0 0 1 0 1.06l-4.25 4.25a.749.749 0 0 1-1.06 0L3.22 6.28a.749.749 0 1 1 1.06-1.06L8 8.939l3.72-3.719a.749.749 0 0 1 1.06 0Z"></path></svg></div></span></div><div data-line-number="201" class="child-of-line-199  react-line-number react-code-text" style="padding-right: 16px;">201</div><div data-line-number="202" class="child-of-line-199  react-line-number react-code-text" style="padding-right: 16px;">202</div><div data-line-number="203" class="child-of-line-199  react-line-number react-code-text" style="padding-right: 16px;">203</div><div data-line-number="204" class="child-of-line-199  react-line-number react-code-text" style="padding-right: 16px;">204</div><div data-line-number="205" class="child-of-line-199  react-line-number react-code-text" style="padding-right: 16px;">205</div><div data-line-number="206" class="child-of-line-199  react-line-number react-code-text" style="padding-right: 16px;">206</div><div data-line-number="207" class="child-of-line-199  react-line-number react-code-text" style="padding-right: 16px;">207</div><div data-line-number="208" class="child-of-line-199  react-line-number react-code-text" style="padding-right: 16px;">208</div><div data-line-number="209" class="child-of-line-199  react-line-number react-code-text" style="padding-right: 16px;">209</div><div data-line-number="210" class="child-of-line-199  react-line-number react-code-text" style="padding-right: 16px;">210</div><div data-line-number="211" class="child-of-line-199  react-line-number react-code-text" style="padding-right: 16px;">211</div><div data-line-number="212" class="child-of-line-199  react-line-number react-code-text" style="padding-right: 16px;">212</div><div data-line-number="213" class="child-of-line-199  react-line-number react-code-text" style="padding-right: 16px;">213</div><div data-line-number="214" class="child-of-line-199  react-line-number react-code-text" style="padding-right: 16px;">214</div><div data-line-number="215" class="react-line-number react-code-text" style="padding-right: 16px;">215</div><div data-line-number="216" class="react-line-number react-code-text" style="padding-right: 16px;">216</div><div data-line-number="217" class="react-line-number react-code-text" style="padding-right: 16px;">217<span class="Box-sc-62in7e-0 gTgIBo"><div aria-label="Collapse code section" role="button" class="Box-sc-62in7e-0 bzYYiL"><svg aria-hidden="true" focusable="false" class="octicon octicon-chevron-down" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align: text-bottom;"><path d="M12.78 5.22a.749.749 0 0 1 0 1.06l-4.25 4.25a.749.749 0 0 1-1.06 0L3.22 6.28a.749.749 0 1 1 1.06-1.06L8 8.939l3.72-3.719a.749.749 0 0 1 1.06 0Z"></path></svg></div></span></div><div data-line-number="218" class="child-of-line-216  react-line-number react-code-text" style="padding-right: 16px;">218</div><div data-line-number="219" class="child-of-line-216  react-line-number react-code-text" style="padding-right: 16px;">219</div><div data-line-number="220" class="child-of-line-216  react-line-number react-code-text" style="padding-right: 16px;">220</div><div data-line-number="221" class="child-of-line-216  react-line-number react-code-text" style="padding-right: 16px;">221</div><div data-line-number="222" class="child-of-line-216  react-line-number react-code-text" style="padding-right: 16px;">222</div><div data-line-number="223" class="child-of-line-216  react-line-number react-code-text" style="padding-right: 16px;">223</div><div data-line-number="224" class="child-of-line-216  react-line-number react-code-text" style="padding-right: 16px;">224</div><div data-line-number="225" class="child-of-line-216  react-line-number react-code-text" style="padding-right: 16px;">225</div><div data-line-number="226" class="child-of-line-216  react-line-number react-code-text" style="padding-right: 16px;">226</div><div data-line-number="227" class="child-of-line-216  react-line-number react-code-text" style="padding-right: 16px;">227</div><div data-line-number="228" class="child-of-line-216  react-line-number react-code-text" style="padding-right: 16px;">228</div><div data-line-number="229" class="child-of-line-216  react-line-number react-code-text" style="padding-right: 16px;">229</div><div data-line-number="230" class="child-of-line-216  react-line-number react-code-text" style="padding-right: 16px;">230</div><div data-line-number="231" class="child-of-line-216  react-line-number react-code-text" style="padding-right: 16px;">231</div><div data-line-number="232" class="child-of-line-216  react-line-number react-code-text" style="padding-right: 16px;">232</div><div data-line-number="233" class="child-of-line-216  react-line-number react-code-text" style="padding-right: 16px;">233</div><div data-line-number="234" class="child-of-line-216  react-line-number react-code-text" style="padding-right: 16px;">234</div><div data-line-number="235" class="child-of-line-216  react-line-number react-code-text" style="padding-right: 16px;">235</div><div data-line-number="236" class="child-of-line-216  react-line-number react-code-text" style="padding-right: 16px;">236</div><div data-line-number="237" class="child-of-line-216  react-line-number react-code-text" style="padding-right: 16px;">237</div><div data-line-number="238" class="react-line-number react-code-text" style="padding-right: 16px;">238</div><div data-line-number="239" class="react-line-number react-code-text" style="padding-right: 16px;">239</div><div data-line-number="240" class="react-line-number react-code-text" style="padding-right: 16px;">240</div></div><div class="react-no-virtualization-wrapper-lines"><div data-line-number="241" class="react-line-number react-code-text" style="padding-right: 16px;">241</div><div data-line-number="242" class="react-line-number react-code-text" style="padding-right: 16px;">242</div><div data-line-number="243" class="react-line-number react-code-text" style="padding-right: 16px;">243</div><div data-line-number="244" class="react-line-number react-code-text" style="padding-right: 16px;">244</div><div data-line-number="245" class="react-line-number react-code-text" style="padding-right: 16px;">245</div><div data-line-number="246" class="react-line-number react-code-text" style="padding-right: 16px;">246</div><div data-line-number="247" class="react-line-number react-code-text" style="padding-right: 16px;">247<span class="Box-sc-62in7e-0 gTgIBo"><div aria-label="Collapse code section" role="button" class="Box-sc-62in7e-0 bzYYiL"><svg aria-hidden="true" focusable="false" class="octicon octicon-chevron-down" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align: text-bottom;"><path d="M12.78 5.22a.749.749 0 0 1 0 1.06l-4.25 4.25a.749.749 0 0 1-1.06 0L3.22 6.28a.749.749 0 1 1 1.06-1.06L8 8.939l3.72-3.719a.749.749 0 0 1 1.06 0Z"></path></svg></div></span></div><div data-line-number="248" class="child-of-line-246  react-line-number react-code-text" style="padding-right: 16px;">248</div><div data-line-number="249" class="child-of-line-246  react-line-number react-code-text" style="padding-right: 16px;">249</div><div data-line-number="250" class="child-of-line-246  react-line-number react-code-text" style="padding-right: 16px;">250</div><div data-line-number="251" class="react-line-number react-code-text" style="padding-right: 16px;">251</div><div data-line-number="252" class="react-line-number react-code-text" style="padding-right: 16px;">252</div><div data-line-number="253" class="react-line-number react-code-text" style="padding-right: 16px;">253</div><div data-line-number="254" class="react-line-number react-code-text" style="padding-right: 16px;">254</div><div data-line-number="255" class="react-line-number react-code-text" style="padding-right: 16px;">255</div><div data-line-number="256" class="react-line-number react-code-text" style="padding-right: 16px;">256</div><div data-line-number="257" class="react-line-number react-code-text" style="padding-right: 16px;">257</div><div data-line-number="258" class="react-line-number react-code-text" style="padding-right: 16px;">258<span class="Box-sc-62in7e-0 gTgIBo"><div aria-label="Collapse code section" role="button" class="Box-sc-62in7e-0 bzYYiL"><svg aria-hidden="true" focusable="false" class="octicon octicon-chevron-down" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align: text-bottom;"><path d="M12.78 5.22a.749.749 0 0 1 0 1.06l-4.25 4.25a.749.749 0 0 1-1.06 0L3.22 6.28a.749.749 0 1 1 1.06-1.06L8 8.939l3.72-3.719a.749.749 0 0 1 1.06 0Z"></path></svg></div></span></div><div data-line-number="259" class="child-of-line-257  react-line-number react-code-text" style="padding-right: 16px;">259</div><div data-line-number="260" class="child-of-line-257  react-line-number react-code-text" style="padding-right: 16px;">260</div><div data-line-number="261" class="child-of-line-257  react-line-number react-code-text" style="padding-right: 16px;">261</div><div data-line-number="262" class="child-of-line-257  react-line-number react-code-text" style="padding-right: 16px;">262</div><div data-line-number="263" class="child-of-line-257  react-line-number react-code-text" style="padding-right: 16px;">263</div><div data-line-number="264" class="child-of-line-257  react-line-number react-code-text" style="padding-right: 16px;">264</div><div data-line-number="265" class="react-line-number react-code-text" style="padding-right: 16px;">265</div><div data-line-number="266" class="react-line-number react-code-text" style="padding-right: 16px;">266</div><div data-line-number="267" class="react-line-number react-code-text" style="padding-right: 16px;">267</div><div data-line-number="268" class="react-line-number react-code-text" style="padding-right: 16px;">268</div><div data-line-number="269" class="react-line-number react-code-text" style="padding-right: 16px;">269</div><div data-line-number="270" class="react-line-number react-code-text" style="padding-right: 16px;">270</div><div data-line-number="271" class="react-line-number react-code-text" style="padding-right: 16px;">271</div><div data-line-number="272" class="react-line-number react-code-text" style="padding-right: 16px;">272</div><div data-line-number="273" class="react-line-number react-code-text" style="padding-right: 16px;">273</div><div data-line-number="274" class="react-line-number react-code-text" style="padding-right: 16px;">274</div><div data-line-number="275" class="react-line-number react-code-text" style="padding-right: 16px;">275</div><div data-line-number="276" class="react-line-number react-code-text" style="padding-right: 16px;">276</div><div data-line-number="277" class="react-line-number react-code-text" style="padding-right: 16px;">277</div><div data-line-number="278" class="react-line-number react-code-text" style="padding-right: 16px;">278<span class="Box-sc-62in7e-0 gTgIBo"><div aria-label="Collapse code section" role="button" class="Box-sc-62in7e-0 bzYYiL"><svg aria-hidden="true" focusable="false" class="octicon octicon-chevron-down" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align: text-bottom;"><path d="M12.78 5.22a.749.749 0 0 1 0 1.06l-4.25 4.25a.749.749 0 0 1-1.06 0L3.22 6.28a.749.749 0 1 1 1.06-1.06L8 8.939l3.72-3.719a.749.749 0 0 1 1.06 0Z"></path></svg></div></span></div><div data-line-number="279" class="child-of-line-277  react-line-number react-code-text" style="padding-right: 16px;">279</div><div data-line-number="280" class="child-of-line-277  react-line-number react-code-text" style="padding-right: 16px;">280</div><div data-line-number="281" class="child-of-line-277  react-line-number react-code-text" style="padding-right: 16px;">281</div><div data-line-number="282" class="react-line-number react-code-text" style="padding-right: 16px;">282</div><div data-line-number="283" class="react-line-number react-code-text" style="padding-right: 16px;">283</div><div data-line-number="284" class="react-line-number react-code-text" style="padding-right: 16px;">284<span class="Box-sc-62in7e-0 gTgIBo"><div aria-label="Collapse code section" role="button" class="Box-sc-62in7e-0 bzYYiL"><svg aria-hidden="true" focusable="false" class="octicon octicon-chevron-down" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align: text-bottom;"><path d="M12.78 5.22a.749.749 0 0 1 0 1.06l-4.25 4.25a.749.749 0 0 1-1.06 0L3.22 6.28a.749.749 0 1 1 1.06-1.06L8 8.939l3.72-3.719a.749.749 0 0 1 1.06 0Z"></path></svg></div></span></div><div data-line-number="285" class="child-of-line-283  react-line-number react-code-text" style="padding-right: 16px;">285</div><div data-line-number="286" class="child-of-line-283  react-line-number react-code-text" style="padding-right: 16px;">286</div><div data-line-number="287" class="child-of-line-283  react-line-number react-code-text" style="padding-right: 16px;">287</div><div data-line-number="288" class="child-of-line-283  react-line-number react-code-text" style="padding-right: 16px;">288</div><div data-line-number="289" class="child-of-line-283  react-line-number react-code-text" style="padding-right: 16px;">289</div><div data-line-number="290" class="child-of-line-283  react-line-number react-code-text" style="padding-right: 16px;">290</div><div data-line-number="291" class="child-of-line-283  react-line-number react-code-text" style="padding-right: 16px;">291</div><div data-line-number="292" class="child-of-line-283  react-line-number react-code-text" style="padding-right: 16px;">292</div><div data-line-number="293" class="react-line-number react-code-text" style="padding-right: 16px;">293</div><div data-line-number="294" class="react-line-number react-code-text" style="padding-right: 16px;">294</div><div data-line-number="295" class="react-line-number react-code-text" style="padding-right: 16px;">295<span class="Box-sc-62in7e-0 gTgIBo"><div aria-label="Collapse code section" role="button" class="Box-sc-62in7e-0 bzYYiL"><svg aria-hidden="true" focusable="false" class="octicon octicon-chevron-down" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align: text-bottom;"><path d="M12.78 5.22a.749.749 0 0 1 0 1.06l-4.25 4.25a.749.749 0 0 1-1.06 0L3.22 6.28a.749.749 0 1 1 1.06-1.06L8 8.939l3.72-3.719a.749.749 0 0 1 1.06 0Z"></path></svg></div></span></div><div data-line-number="296" class="child-of-line-294  react-line-number react-code-text" style="padding-right: 16px;">296</div><div data-line-number="297" class="child-of-line-294  react-line-number react-code-text" style="padding-right: 16px;">297</div><div data-line-number="298" class="child-of-line-294  react-line-number react-code-text" style="padding-right: 16px;">298</div><div data-line-number="299" class="child-of-line-294  react-line-number react-code-text" style="padding-right: 16px;">299</div><div data-line-number="300" class="child-of-line-294  react-line-number react-code-text" style="padding-right: 16px;">300</div></div><div class="react-no-virtualization-wrapper-lines"><div data-line-number="301" class="child-of-line-294  react-line-number react-code-text" style="padding-right: 16px;">301</div><div data-line-number="302" class="react-line-number react-code-text" style="padding-right: 16px;">302</div><div data-line-number="303" class="react-line-number react-code-text" style="padding-right: 16px;">303</div><div data-line-number="304" class="react-line-number react-code-text" style="padding-right: 16px;">304<span class="Box-sc-62in7e-0 gTgIBo"><div aria-label="Collapse code section" role="button" class="Box-sc-62in7e-0 bzYYiL"><svg aria-hidden="true" focusable="false" class="octicon octicon-chevron-down" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align: text-bottom;"><path d="M12.78 5.22a.749.749 0 0 1 0 1.06l-4.25 4.25a.749.749 0 0 1-1.06 0L3.22 6.28a.749.749 0 1 1 1.06-1.06L8 8.939l3.72-3.719a.749.749 0 0 1 1.06 0Z"></path></svg></div></span></div><div data-line-number="305" class="child-of-line-303  react-line-number react-code-text" style="padding-right: 16px;">305</div><div data-line-number="306" class="child-of-line-303  react-line-number react-code-text" style="padding-right: 16px;">306</div><div data-line-number="307" class="child-of-line-303  react-line-number react-code-text" style="padding-right: 16px;">307</div><div data-line-number="308" class="react-line-number react-code-text" style="padding-right: 16px;">308</div><div data-line-number="309" class="react-line-number react-code-text" style="padding-right: 16px;">309</div><div data-line-number="310" class="react-line-number react-code-text" style="padding-right: 16px;">310</div><div data-line-number="311" class="react-line-number react-code-text" style="padding-right: 16px;">311<span class="Box-sc-62in7e-0 gTgIBo"><div aria-label="Collapse code section" role="button" class="Box-sc-62in7e-0 bzYYiL"><svg aria-hidden="true" focusable="false" class="octicon octicon-chevron-down" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" display="inline-block" overflow="visible" style="vertical-align: text-bottom;"><path d="M12.78 5.22a.749.749 0 0 1 0 1.06l-4.25 4.25a.749.749 0 0 1-1.06 0L3.22 6.28a.749.749 0 1 1 1.06-1.06L8 8.939l3.72-3.719a.749.749 0 0 1 1.06 0Z"></path></svg></div></span></div><div data-line-number="312" class="child-of-line-310  react-line-number react-code-text" style="padding-right: 16px;">312</div><div data-line-number="313" class="child-of-line-310  react-line-number react-code-text" style="padding-right: 16px;">313</div><div data-line-number="314" class="child-of-line-310  react-line-number react-code-text" style="padding-right: 16px;">314</div><div data-line-number="315" class="child-of-line-310  react-line-number react-code-text" style="padding-right: 16px;">315</div><div data-line-number="316" class="child-of-line-310  react-line-number react-code-text" style="padding-right: 16px;">316</div><div data-line-number="317" class="child-of-line-310  react-line-number react-code-text" style="padding-right: 16px;">317</div><div data-line-number="318" class="child-of-line-310  react-line-number react-code-text" style="padding-right: 16px;">318</div><div data-line-number="319" class="child-of-line-310  react-line-number react-code-text" style="padding-right: 16px;">319</div><div data-line-number="320" class="react-line-number react-code-text" style="padding-right: 16px;">320</div></div></div><div class="react-code-lines"><div inert="inert"><div class="react-no-virtualization-wrapper"><div id="LC1" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-k">const</span> <span class="pl-c1">USERS_KEY</span> <span class="pl-c1">=</span> <span class="pl-s">'device_profiler_users'</span><span class="pl-kos">;</span></div>
<div id="LC2" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-k">const</span> <span class="pl-c1">DEVICES_KEY</span> <span class="pl-c1">=</span> <span class="pl-s">'device_profiler_devices'</span><span class="pl-kos">;</span></div>
<div id="LC3" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-k">const</span> <span class="pl-c1">CURRENT_USER_KEY</span> <span class="pl-c1">=</span> <span class="pl-s">'device_profiler_current_user'</span><span class="pl-kos">;</span></div>
<div id="LC4" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">
</div>
<div id="LC5" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">
</div>
<div id="LC6" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-k">let</span> <span class="pl-s1">currentUser</span> <span class="pl-c1">=</span> <span class="pl-c1">null</span><span class="pl-kos">;</span></div>
<div id="LC7" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-k">let</span> <span class="pl-s1">editingDeviceId</span> <span class="pl-c1">=</span> <span class="pl-c1">null</span><span class="pl-kos">;</span></div>
<div id="LC8" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">
</div>
<div id="LC9" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">
</div>
<div id="LC10" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">addEventListener</span><span class="pl-kos">(</span><span class="pl-s">'DOMContentLoaded'</span><span class="pl-kos">,</span> <span class="pl-kos">(</span><span class="pl-kos">)</span> <span class="pl-c1">=&gt;</span> <span class="pl-kos">{</span></div>
<div id="LC11" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">    <span class="pl-s1">currentUser</span> <span class="pl-c1">=</span> <span class="pl-c1">JSON</span><span class="pl-kos">.</span><span class="pl-en">parse</span><span class="pl-kos">(</span><span class="pl-s1">localStorage</span><span class="pl-kos">.</span><span class="pl-en">getItem</span><span class="pl-kos">(</span><span class="pl-c1">CURRENT_USER_KEY</span><span class="pl-kos">)</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC12" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">    </div>
<div id="LC13" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">    <span class="pl-k">if</span> <span class="pl-kos">(</span><span class="pl-s1">currentUser</span><span class="pl-kos">)</span> <span class="pl-kos">{</span></div>
<div id="LC14" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">        <span class="pl-en">showDashboard</span><span class="pl-kos">(</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC15" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">    <span class="pl-kos">}</span> <span class="pl-k">else</span> <span class="pl-kos">{</span></div>
<div id="LC16" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">        <span class="pl-en">showAuth</span><span class="pl-kos">(</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC17" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">    <span class="pl-kos">}</span></div>
<div id="LC18" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">
</div>
<div id="LC19" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">    <span class="pl-en">setupEventListeners</span><span class="pl-kos">(</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC20" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-kos">}</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC21" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">
</div>
<div id="LC22" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">
</div>
<div id="LC23" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-k">function</span> <span class="pl-en">setupEventListeners</span><span class="pl-kos">(</span><span class="pl-kos">)</span> <span class="pl-kos">{</span></div>
<div id="LC24" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-22 ">    <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'loginForm'</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-en">addEventListener</span><span class="pl-kos">(</span><span class="pl-s">'submit'</span><span class="pl-kos">,</span> <span class="pl-s1">handleLogin</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC25" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-22 ">    <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'registerForm'</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-en">addEventListener</span><span class="pl-kos">(</span><span class="pl-s">'submit'</span><span class="pl-kos">,</span> <span class="pl-s1">handleRegister</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC26" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-22 ">    <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'deviceForm'</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-en">addEventListener</span><span class="pl-kos">(</span><span class="pl-s">'submit'</span><span class="pl-kos">,</span> <span class="pl-s1">handleDeviceSubmit</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC27" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-kos">}</span></div>
<div id="LC28" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">
</div>
<div id="LC29" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">
</div>
<div id="LC30" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-k">function</span> <span class="pl-en">switchTab</span><span class="pl-kos">(</span><span class="pl-s1">tab</span><span class="pl-kos">)</span> <span class="pl-kos">{</span></div>
<div id="LC31" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-29 ">    <span class="pl-k">const</span> <span class="pl-s1">loginForm</span> <span class="pl-c1">=</span> <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'loginForm'</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC32" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-29 ">    <span class="pl-k">const</span> <span class="pl-s1">registerForm</span> <span class="pl-c1">=</span> <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'registerForm'</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC33" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-29 ">    <span class="pl-k">const</span> <span class="pl-s1">tabs</span> <span class="pl-c1">=</span> <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">querySelectorAll</span><span class="pl-kos">(</span><span class="pl-s">'.tab-btn'</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC34" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-29 ">
</div>
<div id="LC35" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-29 ">    <span class="pl-s1">tabs</span><span class="pl-kos">.</span><span class="pl-en">forEach</span><span class="pl-kos">(</span><span class="pl-s1">t</span> <span class="pl-c1">=&gt;</span> <span class="pl-s1">t</span><span class="pl-kos">.</span><span class="pl-c1">classList</span><span class="pl-kos">.</span><span class="pl-en">remove</span><span class="pl-kos">(</span><span class="pl-s">'active'</span><span class="pl-kos">)</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC36" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-29 ">
</div>
<div id="LC37" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-29 ">    <span class="pl-k">if</span> <span class="pl-kos">(</span><span class="pl-s1">tab</span> <span class="pl-c1">===</span> <span class="pl-s">'login'</span><span class="pl-kos">)</span> <span class="pl-kos">{</span></div>
<div id="LC38" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-29 ">        <span class="pl-s1">loginForm</span><span class="pl-kos">.</span><span class="pl-c1">style</span><span class="pl-kos">.</span><span class="pl-c1">display</span> <span class="pl-c1">=</span> <span class="pl-s">'block'</span><span class="pl-kos">;</span></div>
<div id="LC39" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-29 ">        <span class="pl-s1">registerForm</span><span class="pl-kos">.</span><span class="pl-c1">style</span><span class="pl-kos">.</span><span class="pl-c1">display</span> <span class="pl-c1">=</span> <span class="pl-s">'none'</span><span class="pl-kos">;</span></div>
<div id="LC40" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-29 ">        <span class="pl-s1">tabs</span><span class="pl-kos">[</span><span class="pl-c1">0</span><span class="pl-kos">]</span><span class="pl-kos">.</span><span class="pl-c1">classList</span><span class="pl-kos">.</span><span class="pl-en">add</span><span class="pl-kos">(</span><span class="pl-s">'active'</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC41" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-29 ">    <span class="pl-kos">}</span> <span class="pl-k">else</span> <span class="pl-kos">{</span></div>
<div id="LC42" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-29 ">        <span class="pl-s1">loginForm</span><span class="pl-kos">.</span><span class="pl-c1">style</span><span class="pl-kos">.</span><span class="pl-c1">display</span> <span class="pl-c1">=</span> <span class="pl-s">'none'</span><span class="pl-kos">;</span></div>
<div id="LC43" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-29 ">        <span class="pl-s1">registerForm</span><span class="pl-kos">.</span><span class="pl-c1">style</span><span class="pl-kos">.</span><span class="pl-c1">display</span> <span class="pl-c1">=</span> <span class="pl-s">'block'</span><span class="pl-kos">;</span></div>
<div id="LC44" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-29 ">        <span class="pl-s1">tabs</span><span class="pl-kos">[</span><span class="pl-c1">1</span><span class="pl-kos">]</span><span class="pl-kos">.</span><span class="pl-c1">classList</span><span class="pl-kos">.</span><span class="pl-en">add</span><span class="pl-kos">(</span><span class="pl-s">'active'</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC45" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-29 ">    <span class="pl-kos">}</span></div>
<div id="LC46" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-kos">}</span></div>
<div id="LC47" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">
</div>
<div id="LC48" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">
</div>
<div id="LC49" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-k">function</span> <span class="pl-en">handleLogin</span><span class="pl-kos">(</span><span class="pl-s1">e</span><span class="pl-kos">)</span> <span class="pl-kos">{</span></div>
<div id="LC50" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-48 ">    <span class="pl-s1">e</span><span class="pl-kos">.</span><span class="pl-en">preventDefault</span><span class="pl-kos">(</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC51" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-48 ">    <span class="pl-k">const</span> <span class="pl-s1">email</span> <span class="pl-c1">=</span> <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'loginEmail'</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-c1">value</span><span class="pl-kos">;</span></div>
<div id="LC52" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-48 ">    <span class="pl-k">const</span> <span class="pl-s1">password</span> <span class="pl-c1">=</span> <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'loginPassword'</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-c1">value</span><span class="pl-kos">;</span></div>
<div id="LC53" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-48 ">
</div>
<div id="LC54" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-48 ">    <span class="pl-k">const</span> <span class="pl-s1">users</span> <span class="pl-c1">=</span> <span class="pl-en">getUsers</span><span class="pl-kos">(</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC55" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-48 ">    <span class="pl-k">const</span> <span class="pl-s1">user</span> <span class="pl-c1">=</span> <span class="pl-s1">users</span><span class="pl-kos">.</span><span class="pl-en">find</span><span class="pl-kos">(</span><span class="pl-s1">u</span> <span class="pl-c1">=&gt;</span> <span class="pl-s1">u</span><span class="pl-kos">.</span><span class="pl-c1">email</span> <span class="pl-c1">===</span> <span class="pl-s1">email</span> <span class="pl-c1">&amp;&amp;</span> <span class="pl-s1">u</span><span class="pl-kos">.</span><span class="pl-c1">password</span> <span class="pl-c1">===</span> <span class="pl-s1">password</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC56" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-48 ">
</div>
<div id="LC57" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-48 ">    <span class="pl-k">if</span> <span class="pl-kos">(</span><span class="pl-s1">user</span><span class="pl-kos">)</span> <span class="pl-kos">{</span></div>
<div id="LC58" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-48 ">        <span class="pl-s1">currentUser</span> <span class="pl-c1">=</span> <span class="pl-s1">user</span><span class="pl-kos">;</span></div>
<div id="LC59" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-48 ">        <span class="pl-s1">localStorage</span><span class="pl-kos">.</span><span class="pl-en">setItem</span><span class="pl-kos">(</span><span class="pl-c1">CURRENT_USER_KEY</span><span class="pl-kos">,</span> <span class="pl-c1">JSON</span><span class="pl-kos">.</span><span class="pl-en">stringify</span><span class="pl-kos">(</span><span class="pl-s1">user</span><span class="pl-kos">)</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC60" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-48 ">        <span class="pl-en">showToast</span><span class="pl-kos">(</span><span class="pl-s">'Welcome back!'</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div></div>
<div class="react-no-virtualization-wrapper"><div id="LC61" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-48 ">        <span class="pl-en">showDashboard</span><span class="pl-kos">(</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC62" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-48 ">    <span class="pl-kos">}</span> <span class="pl-k">else</span> <span class="pl-kos">{</span></div>
<div id="LC63" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-48 ">        <span class="pl-en">showToast</span><span class="pl-kos">(</span><span class="pl-s">'Invalid email or password'</span><span class="pl-kos">,</span> <span class="pl-c1">true</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC64" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-48 ">    <span class="pl-kos">}</span></div>
<div id="LC65" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-kos">}</span></div>
<div id="LC66" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">
</div>
<div id="LC67" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-k">function</span> <span class="pl-en">handleRegister</span><span class="pl-kos">(</span><span class="pl-s1">e</span><span class="pl-kos">)</span> <span class="pl-kos">{</span></div>
<div id="LC68" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-66 ">    <span class="pl-s1">e</span><span class="pl-kos">.</span><span class="pl-en">preventDefault</span><span class="pl-kos">(</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC69" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-66 ">    <span class="pl-k">const</span> <span class="pl-s1">email</span> <span class="pl-c1">=</span> <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'registerEmail'</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-c1">value</span><span class="pl-kos">;</span></div>
<div id="LC70" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-66 ">    <span class="pl-k">const</span> <span class="pl-s1">password</span> <span class="pl-c1">=</span> <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'registerPassword'</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-c1">value</span><span class="pl-kos">;</span></div>
<div id="LC71" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-66 ">    <span class="pl-k">const</span> <span class="pl-s1">confirmPassword</span> <span class="pl-c1">=</span> <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'confirmPassword'</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-c1">value</span><span class="pl-kos">;</span></div>
<div id="LC72" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-66 ">
</div>
<div id="LC73" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-66 ">    <span class="pl-k">if</span> <span class="pl-kos">(</span><span class="pl-s1">password</span> <span class="pl-c1">!==</span> <span class="pl-s1">confirmPassword</span><span class="pl-kos">)</span> <span class="pl-kos">{</span></div>
<div id="LC74" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-66 ">        <span class="pl-en">showToast</span><span class="pl-kos">(</span><span class="pl-s">"Passwords don't match"</span><span class="pl-kos">,</span> <span class="pl-c1">true</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC75" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-66 ">        <span class="pl-k">return</span><span class="pl-kos">;</span></div>
<div id="LC76" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-66 ">    <span class="pl-kos">}</span></div>
<div id="LC77" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-66 ">
</div>
<div id="LC78" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-66 ">    <span class="pl-k">if</span> <span class="pl-kos">(</span><span class="pl-s1">password</span><span class="pl-kos">.</span><span class="pl-c1">length</span> <span class="pl-c1">&lt;</span> <span class="pl-c1">8</span><span class="pl-kos">)</span> <span class="pl-kos">{</span></div>
<div id="LC79" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-66 ">        <span class="pl-en">showToast</span><span class="pl-kos">(</span><span class="pl-s">'Password must be at least 8 characters'</span><span class="pl-kos">,</span> <span class="pl-c1">true</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC80" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-66 ">        <span class="pl-k">return</span><span class="pl-kos">;</span></div>
<div id="LC81" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-66 ">    <span class="pl-kos">}</span></div>
<div id="LC82" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-66 ">
</div>
<div id="LC83" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-66 ">    <span class="pl-k">const</span> <span class="pl-s1">users</span> <span class="pl-c1">=</span> <span class="pl-en">getUsers</span><span class="pl-kos">(</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC84" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-66 ">    <span class="pl-k">if</span> <span class="pl-kos">(</span><span class="pl-s1">users</span><span class="pl-kos">.</span><span class="pl-en">find</span><span class="pl-kos">(</span><span class="pl-s1">u</span> <span class="pl-c1">=&gt;</span> <span class="pl-s1">u</span><span class="pl-kos">.</span><span class="pl-c1">email</span> <span class="pl-c1">===</span> <span class="pl-s1">email</span><span class="pl-kos">)</span><span class="pl-kos">)</span> <span class="pl-kos">{</span></div>
<div id="LC85" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-66 ">        <span class="pl-en">showToast</span><span class="pl-kos">(</span><span class="pl-s">'User already exists'</span><span class="pl-kos">,</span> <span class="pl-c1">true</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC86" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-66 ">        <span class="pl-k">return</span><span class="pl-kos">;</span></div>
<div id="LC87" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-66 ">    <span class="pl-kos">}</span></div>
<div id="LC88" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-66 ">
</div>
<div id="LC89" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-66 ">    <span class="pl-k">const</span> <span class="pl-s1">newUser</span> <span class="pl-c1">=</span> <span class="pl-kos">{</span></div>
<div id="LC90" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-66 ">        <span class="pl-c1">id</span>: <span class="pl-v">Date</span><span class="pl-kos">.</span><span class="pl-en">now</span><span class="pl-kos">(</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-en">toString</span><span class="pl-kos">(</span><span class="pl-kos">)</span><span class="pl-kos">,</span></div>
<div id="LC91" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-66 ">        email<span class="pl-kos">,</span></div>
<div id="LC92" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-66 ">        password<span class="pl-kos">,</span></div>
<div id="LC93" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-66 ">        <span class="pl-c1">createdAt</span>: <span class="pl-k">new</span> <span class="pl-v">Date</span><span class="pl-kos">(</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-en">toISOString</span><span class="pl-kos">(</span><span class="pl-kos">)</span></div>
<div id="LC94" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-66 ">    <span class="pl-kos">}</span><span class="pl-kos">;</span></div>
<div id="LC95" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-66 ">
</div>
<div id="LC96" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-66 ">    <span class="pl-s1">users</span><span class="pl-kos">.</span><span class="pl-en">push</span><span class="pl-kos">(</span><span class="pl-s1">newUser</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC97" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-66 ">    <span class="pl-s1">localStorage</span><span class="pl-kos">.</span><span class="pl-en">setItem</span><span class="pl-kos">(</span><span class="pl-c1">USERS_KEY</span><span class="pl-kos">,</span> <span class="pl-c1">JSON</span><span class="pl-kos">.</span><span class="pl-en">stringify</span><span class="pl-kos">(</span><span class="pl-s1">users</span><span class="pl-kos">)</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC98" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-66 ">    </div>
<div id="LC99" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-66 ">    <span class="pl-s1">currentUser</span> <span class="pl-c1">=</span> <span class="pl-s1">newUser</span><span class="pl-kos">;</span></div>
<div id="LC100" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-66 ">    <span class="pl-s1">localStorage</span><span class="pl-kos">.</span><span class="pl-en">setItem</span><span class="pl-kos">(</span><span class="pl-c1">CURRENT_USER_KEY</span><span class="pl-kos">,</span> <span class="pl-c1">JSON</span><span class="pl-kos">.</span><span class="pl-en">stringify</span><span class="pl-kos">(</span><span class="pl-s1">newUser</span><span class="pl-kos">)</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC101" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-66 ">    </div>
<div id="LC102" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-66 ">    <span class="pl-en">showToast</span><span class="pl-kos">(</span><span class="pl-s">'Account created successfully!'</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC103" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-66 ">    <span class="pl-en">showDashboard</span><span class="pl-kos">(</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC104" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-kos">}</span></div>
<div id="LC105" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">
</div>
<div id="LC106" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-k">function</span> <span class="pl-en">logout</span><span class="pl-kos">(</span><span class="pl-kos">)</span> <span class="pl-kos">{</span></div>
<div id="LC107" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-105 ">    <span class="pl-s1">currentUser</span> <span class="pl-c1">=</span> <span class="pl-c1">null</span><span class="pl-kos">;</span></div>
<div id="LC108" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-105 ">    <span class="pl-s1">localStorage</span><span class="pl-kos">.</span><span class="pl-en">removeItem</span><span class="pl-kos">(</span><span class="pl-c1">CURRENT_USER_KEY</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC109" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-105 ">    <span class="pl-en">showToast</span><span class="pl-kos">(</span><span class="pl-s">'Logged out successfully'</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC110" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-105 ">    <span class="pl-en">showAuth</span><span class="pl-kos">(</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC111" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-kos">}</span></div>
<div id="LC112" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">
</div>
<div id="LC113" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">
</div>
<div id="LC114" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-k">function</span> <span class="pl-en">showAuth</span><span class="pl-kos">(</span><span class="pl-kos">)</span> <span class="pl-kos">{</span></div>
<div id="LC115" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">    <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'authScreen'</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-c1">style</span><span class="pl-kos">.</span><span class="pl-c1">display</span> <span class="pl-c1">=</span> <span class="pl-s">'block'</span><span class="pl-kos">;</span></div>
<div id="LC116" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">    <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'dashboardScreen'</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-c1">style</span><span class="pl-kos">.</span><span class="pl-c1">display</span> <span class="pl-c1">=</span> <span class="pl-s">'none'</span><span class="pl-kos">;</span></div>
<div id="LC117" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-kos">}</span></div>
<div id="LC118" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">
</div>
<div id="LC119" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-k">function</span> <span class="pl-en">showDashboard</span><span class="pl-kos">(</span><span class="pl-kos">)</span> <span class="pl-kos">{</span></div>
<div id="LC120" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-118 ">    <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'authScreen'</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-c1">style</span><span class="pl-kos">.</span><span class="pl-c1">display</span> <span class="pl-c1">=</span> <span class="pl-s">'none'</span><span class="pl-kos">;</span></div></div>
<div class="react-no-virtualization-wrapper"><div id="LC121" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-118 ">    <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'dashboardScreen'</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-c1">style</span><span class="pl-kos">.</span><span class="pl-c1">display</span> <span class="pl-c1">=</span> <span class="pl-s">'block'</span><span class="pl-kos">;</span></div>
<div id="LC122" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-118 ">    <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'userEmail'</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-c1">textContent</span> <span class="pl-c1">=</span> <span class="pl-s1">currentUser</span><span class="pl-kos">.</span><span class="pl-c1">email</span><span class="pl-kos">;</span></div>
<div id="LC123" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-118 ">    <span class="pl-en">loadDevices</span><span class="pl-kos">(</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC124" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-kos">}</span></div>
<div id="LC125" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">
</div>
<div id="LC126" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">
</div>
<div id="LC127" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-k">function</span> <span class="pl-en">loadDevices</span><span class="pl-kos">(</span><span class="pl-kos">)</span> <span class="pl-kos">{</span></div>
<div id="LC128" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 ">    <span class="pl-k">const</span> <span class="pl-s1">devices</span> <span class="pl-c1">=</span> <span class="pl-en">getUserDevices</span><span class="pl-kos">(</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC129" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 ">    <span class="pl-k">const</span> <span class="pl-s1">tableBody</span> <span class="pl-c1">=</span> <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'deviceTableBody'</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC130" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 ">    <span class="pl-k">const</span> <span class="pl-s1">emptyState</span> <span class="pl-c1">=</span> <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'emptyState'</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC131" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 ">    <span class="pl-k">const</span> <span class="pl-s1">deviceTable</span> <span class="pl-c1">=</span> <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'deviceTable'</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC132" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 ">    <span class="pl-k">const</span> <span class="pl-s1">deviceCount</span> <span class="pl-c1">=</span> <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'deviceCount'</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC133" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 ">
</div>
<div id="LC134" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 ">    <span class="pl-s1">deviceCount</span><span class="pl-kos">.</span><span class="pl-c1">textContent</span> <span class="pl-c1">=</span> <span class="pl-s">`<span class="pl-s1"><span class="pl-kos">${</span><span class="pl-s1">devices</span><span class="pl-kos">.</span><span class="pl-c1">length</span><span class="pl-kos">}</span></span> device<span class="pl-s1"><span class="pl-kos">${</span><span class="pl-s1">devices</span><span class="pl-kos">.</span><span class="pl-c1">length</span> <span class="pl-c1">!==</span> <span class="pl-c1">1</span> ? <span class="pl-s">'s'</span> : <span class="pl-s">''</span><span class="pl-kos">}</span></span> registered`</span><span class="pl-kos">;</span></div>
<div id="LC135" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 ">
</div>
<div id="LC136" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 ">    <span class="pl-k">if</span> <span class="pl-kos">(</span><span class="pl-s1">devices</span><span class="pl-kos">.</span><span class="pl-c1">length</span> <span class="pl-c1">===</span> <span class="pl-c1">0</span><span class="pl-kos">)</span> <span class="pl-kos">{</span></div>
<div id="LC137" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 ">        <span class="pl-s1">emptyState</span><span class="pl-kos">.</span><span class="pl-c1">style</span><span class="pl-kos">.</span><span class="pl-c1">display</span> <span class="pl-c1">=</span> <span class="pl-s">'block'</span><span class="pl-kos">;</span></div>
<div id="LC138" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 ">        <span class="pl-s1">deviceTable</span><span class="pl-kos">.</span><span class="pl-c1">style</span><span class="pl-kos">.</span><span class="pl-c1">display</span> <span class="pl-c1">=</span> <span class="pl-s">'none'</span><span class="pl-kos">;</span></div>
<div id="LC139" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 ">        <span class="pl-k">return</span><span class="pl-kos">;</span></div>
<div id="LC140" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 ">    <span class="pl-kos">}</span></div>
<div id="LC141" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 ">
</div>
<div id="LC142" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 ">    <span class="pl-s1">emptyState</span><span class="pl-kos">.</span><span class="pl-c1">style</span><span class="pl-kos">.</span><span class="pl-c1">display</span> <span class="pl-c1">=</span> <span class="pl-s">'none'</span><span class="pl-kos">;</span></div>
<div id="LC143" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 ">    <span class="pl-s1">deviceTable</span><span class="pl-kos">.</span><span class="pl-c1">style</span><span class="pl-kos">.</span><span class="pl-c1">display</span> <span class="pl-c1">=</span> <span class="pl-s">'block'</span><span class="pl-kos">;</span></div>
<div id="LC144" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 ">
</div>
<div id="LC145" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 ">    <span class="pl-s1">tableBody</span><span class="pl-kos">.</span><span class="pl-c1">innerHTML</span> <span class="pl-c1">=</span> <span class="pl-s1">devices</span><span class="pl-kos">.</span><span class="pl-en">map</span><span class="pl-kos">(</span><span class="pl-s1">device</span> <span class="pl-c1">=&gt;</span> <span class="pl-s">`</span></div>
<div id="LC146" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 "><span class="pl-s">        &lt;tr&gt;</span></div>
<div id="LC147" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 "><span class="pl-s">            &lt;td&gt;</span></div>
<div id="LC148" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 "><span class="pl-s">                &lt;div class="device-icon"&gt;</span></div>
<div id="LC149" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 "><span class="pl-s">                    <span class="pl-s1"><span class="pl-kos">${</span><span class="pl-en">getDeviceIcon</span><span class="pl-kos">(</span><span class="pl-s1">device</span><span class="pl-kos">.</span><span class="pl-c1">type</span><span class="pl-kos">)</span><span class="pl-kos">}</span></span></span></div>
<div id="LC150" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 "><span class="pl-s">                    <span class="pl-s1"><span class="pl-kos">${</span><span class="pl-s1">device</span><span class="pl-kos">.</span><span class="pl-c1">name</span><span class="pl-kos">}</span></span></span></div>
<div id="LC151" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 "><span class="pl-s">                &lt;/div&gt;</span></div>
<div id="LC152" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 "><span class="pl-s">            &lt;/td&gt;</span></div>
<div id="LC153" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 "><span class="pl-s">            &lt;td&gt;<span class="pl-s1"><span class="pl-kos">${</span><span class="pl-s1">device</span><span class="pl-kos">.</span><span class="pl-c1">type</span><span class="pl-kos">}</span></span>&lt;/td&gt;</span></div>
<div id="LC154" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 "><span class="pl-s">            &lt;td&gt;&lt;span class="status-badge status-<span class="pl-s1"><span class="pl-kos">${</span><span class="pl-s1">device</span><span class="pl-kos">.</span><span class="pl-c1">status</span><span class="pl-kos">.</span><span class="pl-en">toLowerCase</span><span class="pl-kos">(</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-en">replace</span><span class="pl-kos">(</span><span class="pl-s">' '</span><span class="pl-kos">,</span> <span class="pl-s">'-'</span><span class="pl-kos">)</span><span class="pl-kos">}</span></span>"&gt;<span class="pl-s1"><span class="pl-kos">${</span><span class="pl-s1">device</span><span class="pl-kos">.</span><span class="pl-c1">status</span><span class="pl-kos">}</span></span>&lt;/span&gt;&lt;/td&gt;</span></div>
<div id="LC155" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 "><span class="pl-s">            &lt;td&gt;<span class="pl-s1"><span class="pl-kos">${</span><span class="pl-s1">device</span><span class="pl-kos">.</span><span class="pl-c1">assignedUser</span><span class="pl-kos">}</span></span>&lt;/td&gt;</span></div>
<div id="LC156" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 "><span class="pl-s">            &lt;td&gt;<span class="pl-s1"><span class="pl-kos">${</span><span class="pl-k">new</span> <span class="pl-v">Date</span><span class="pl-kos">(</span><span class="pl-s1">device</span><span class="pl-kos">.</span><span class="pl-c1">lastActiveDate</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-en">toLocaleDateString</span><span class="pl-kos">(</span><span class="pl-kos">)</span><span class="pl-kos">}</span></span>&lt;/td&gt;</span></div>
<div id="LC157" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 "><span class="pl-s">            &lt;td&gt;</span></div>
<div id="LC158" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 "><span class="pl-s">                &lt;div class="action-btns"&gt;</span></div>
<div id="LC159" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 "><span class="pl-s">                    &lt;button class="icon-btn" onclick="editDevice('<span class="pl-s1"><span class="pl-kos">${</span><span class="pl-s1">device</span><span class="pl-kos">.</span><span class="pl-c1">id</span><span class="pl-kos">}</span></span>')"&gt;</span></div>
<div id="LC160" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 "><span class="pl-s">                        &lt;svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"&gt;</span></div>
<div id="LC161" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 "><span class="pl-s">                            &lt;path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"&gt;&lt;/path&gt;</span></div>
<div id="LC162" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 "><span class="pl-s">                            &lt;path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"&gt;&lt;/path&gt;</span></div>
<div id="LC163" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 "><span class="pl-s">                        &lt;/svg&gt;</span></div>
<div id="LC164" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 "><span class="pl-s">                    &lt;/button&gt;</span></div>
<div id="LC165" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 "><span class="pl-s">                    &lt;button class="icon-btn delete" onclick="openDeleteDialog('<span class="pl-s1"><span class="pl-kos">${</span><span class="pl-s1">device</span><span class="pl-kos">.</span><span class="pl-c1">id</span><span class="pl-kos">}</span></span>', '<span class="pl-s1"><span class="pl-kos">${</span><span class="pl-s1">device</span><span class="pl-kos">.</span><span class="pl-c1">name</span><span class="pl-kos">}</span></span>')"&gt;</span></div>
<div id="LC166" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 "><span class="pl-s">                        &lt;svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"&gt;</span></div>
<div id="LC167" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 "><span class="pl-s">                            &lt;polyline points="3 6 5 6 21 6"&gt;&lt;/polyline&gt;</span></div>
<div id="LC168" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 "><span class="pl-s">                            &lt;path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"&gt;&lt;/path&gt;</span></div>
<div id="LC169" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 "><span class="pl-s">                        &lt;/svg&gt;</span></div>
<div id="LC170" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 "><span class="pl-s">                    &lt;/button&gt;</span></div>
<div id="LC171" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 "><span class="pl-s">                &lt;/div&gt;</span></div>
<div id="LC172" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 "><span class="pl-s">            &lt;/td&gt;</span></div>
<div id="LC173" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 "><span class="pl-s">        &lt;/tr&gt;</span></div>
<div id="LC174" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-126 "><span class="pl-s">    `</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-en">join</span><span class="pl-kos">(</span><span class="pl-s">''</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC175" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-kos">}</span></div>
<div id="LC176" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">
</div>
<div id="LC177" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-k">function</span> <span class="pl-en">getDeviceIcon</span><span class="pl-kos">(</span><span class="pl-s1">type</span><span class="pl-kos">)</span> <span class="pl-kos">{</span></div>
<div id="LC178" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-176 ">    <span class="pl-k">const</span> <span class="pl-s1">icons</span> <span class="pl-c1">=</span> <span class="pl-kos">{</span></div>
<div id="LC179" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-176 ">        <span class="pl-s">'Laptop'</span>: <span class="pl-s">'&lt;svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"&gt;&lt;rect x="2" y="3" width="20" height="14" rx="2" ry="2"&gt;&lt;/rect&gt;&lt;line x1="8" y1="21" x2="16" y2="21"&gt;&lt;/line&gt;&lt;line x1="12" y1="17" x2="12" y2="21"&gt;&lt;/line&gt;&lt;/svg&gt;'</span><span class="pl-kos">,</span></div>
<div id="LC180" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-176 ">        <span class="pl-s">'Desktop'</span>: <span class="pl-s">'&lt;svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"&gt;&lt;rect x="2" y="3" width="20" height="14" rx="2" ry="2"&gt;&lt;/rect&gt;&lt;line x1="8" y1="21" x2="16" y2="21"&gt;&lt;/line&gt;&lt;line x1="12" y1="17" x2="12" y2="21"&gt;&lt;/line&gt;&lt;/svg&gt;'</span><span class="pl-kos">,</span></div></div>
<div class="react-no-virtualization-wrapper"><div id="LC181" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-176 ">        <span class="pl-s">'Phone'</span>: <span class="pl-s">'&lt;svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"&gt;&lt;rect x="5" y="2" width="14" height="20" rx="2" ry="2"&gt;&lt;/rect&gt;&lt;line x1="12" y1="18" x2="12.01" y2="18"&gt;&lt;/line&gt;&lt;/svg&gt;'</span><span class="pl-kos">,</span></div>
<div id="LC182" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-176 ">        <span class="pl-s">'Tablet'</span>: <span class="pl-s">'&lt;svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"&gt;&lt;rect x="4" y="2" width="16" height="20" rx="2" ry="2"&gt;&lt;/rect&gt;&lt;line x1="12" y1="18" x2="12.01" y2="18"&gt;&lt;/line&gt;&lt;/svg&gt;'</span><span class="pl-kos">,</span></div>
<div id="LC183" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-176 ">        <span class="pl-s">'Router'</span>: <span class="pl-s">'&lt;svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"&gt;&lt;rect x="2" y="8" width="20" height="8" rx="2" ry="2"&gt;&lt;/rect&gt;&lt;line x1="12" y1="16" x2="12" y2="20"&gt;&lt;/line&gt;&lt;circle cx="7.5" cy="12" r="0.8"&gt;&lt;/circle&gt;&lt;circle cx="12" cy="12" r="0.8"&gt;&lt;/circle&gt;&lt;circle cx="16.5" cy="12" r="0.8"&gt;&lt;/circle&gt;&lt;path d="M8 6c2-2 6-2 8 0" /&gt;&lt;/svg&gt;'</span><span class="pl-kos">,</span></div>
<div id="LC184" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-176 ">        <span class="pl-s">'Hardware'</span>: <span class="pl-s">'&lt;svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"&gt;&lt;rect x="6" y="6" width="12" height="12" rx="2" ry="2"&gt;&lt;/rect&gt;&lt;line x1="9" y1="3" x2="9" y2="6"&gt;&lt;/line&gt;&lt;line x1="15" y1="3" x2="15" y2="6"&gt;&lt;/line&gt;&lt;line x1="9" y1="18" x2="9" y2="21"&gt;&lt;/line&gt;&lt;line x1="15" y1="18" x2="15" y2="21"&gt;&lt;/line&gt;&lt;line x1="3" y1="9" x2="6" y2="9"&gt;&lt;/line&gt;&lt;line x1="3" y1="15" x2="6" y2="15"&gt;&lt;/line&gt;&lt;line x1="18" y1="9" x2="21" y2="9"&gt;&lt;/line&gt;&lt;line x1="18" y1="15" x2="21" y2="15"&gt;&lt;/line&gt;&lt;path d="M8 8h8v8H8z" /&gt;&lt;/svg&gt;'</span><span class="pl-kos">,</span></div>
<div id="LC185" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-176 ">        <span class="pl-s">'Software'</span>: <span class="pl-s">'&lt;svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"&gt;&lt;path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"&gt;&lt;/path&gt;&lt;path d="M14 2v6h6"&gt;&lt;/path&gt;&lt;polyline points="9 13 7 11 9 9"&gt;&lt;/polyline&gt;&lt;polyline points="15 13 17 11 15 9"&gt;&lt;/polyline&gt;&lt;/svg&gt;'</span><span class="pl-kos">,</span></div>
<div id="LC186" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-176 ">        <span class="pl-s">'Other'</span>: <span class="pl-s">'&lt;svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"&gt;&lt;rect x="2" y="3" width="20" height="14" rx="2" ry="2"&gt;&lt;/rect&gt;&lt;/svg&gt;'</span></div>
<div id="LC187" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-176 ">    <span class="pl-kos">}</span><span class="pl-kos">;</span></div>
<div id="LC188" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-176 ">    <span class="pl-k">return</span> <span class="pl-s1">icons</span><span class="pl-kos">[</span><span class="pl-s1">type</span><span class="pl-kos">]</span> <span class="pl-c1">||</span> <span class="pl-s1">icons</span><span class="pl-kos">[</span><span class="pl-s">'Other'</span><span class="pl-kos">]</span><span class="pl-kos">;</span></div>
<div id="LC189" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-kos">}</span></div>
<div id="LC190" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">
</div>
<div id="LC191" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-k">function</span> <span class="pl-en">openAddDevice</span><span class="pl-kos">(</span><span class="pl-kos">)</span> <span class="pl-kos">{</span></div>
<div id="LC192" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-190 ">    <span class="pl-s1">editingDeviceId</span> <span class="pl-c1">=</span> <span class="pl-c1">null</span><span class="pl-kos">;</span></div>
<div id="LC193" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-190 ">    <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'dialogTitle'</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-c1">textContent</span> <span class="pl-c1">=</span> <span class="pl-s">'Add New Device'</span><span class="pl-kos">;</span></div>
<div id="LC194" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-190 ">    <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'saveBtn'</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-c1">textContent</span> <span class="pl-c1">=</span> <span class="pl-s">'Add Device'</span><span class="pl-kos">;</span></div>
<div id="LC195" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-190 ">    <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'deviceForm'</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-en">reset</span><span class="pl-kos">(</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC196" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-190 ">    <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'lastActiveDate'</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-c1">value</span> <span class="pl-c1">=</span> <span class="pl-k">new</span> <span class="pl-v">Date</span><span class="pl-kos">(</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-en">toISOString</span><span class="pl-kos">(</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-en">split</span><span class="pl-kos">(</span><span class="pl-s">'T'</span><span class="pl-kos">)</span><span class="pl-kos">[</span><span class="pl-c1">0</span><span class="pl-kos">]</span><span class="pl-kos">;</span></div>
<div id="LC197" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-190 ">    <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'deviceDialog'</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-c1">style</span><span class="pl-kos">.</span><span class="pl-c1">display</span> <span class="pl-c1">=</span> <span class="pl-s">'flex'</span><span class="pl-kos">;</span></div>
<div id="LC198" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-kos">}</span></div>
<div id="LC199" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">
</div>
<div id="LC200" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-k">function</span> <span class="pl-en">editDevice</span><span class="pl-kos">(</span><span class="pl-s1">id</span><span class="pl-kos">)</span> <span class="pl-kos">{</span></div>
<div id="LC201" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-199 ">    <span class="pl-k">const</span> <span class="pl-s1">devices</span> <span class="pl-c1">=</span> <span class="pl-en">getAllDevices</span><span class="pl-kos">(</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC202" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-199 ">    <span class="pl-k">const</span> <span class="pl-s1">device</span> <span class="pl-c1">=</span> <span class="pl-s1">devices</span><span class="pl-kos">.</span><span class="pl-en">find</span><span class="pl-kos">(</span><span class="pl-s1">d</span> <span class="pl-c1">=&gt;</span> <span class="pl-s1">d</span><span class="pl-kos">.</span><span class="pl-c1">id</span> <span class="pl-c1">===</span> <span class="pl-s1">id</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC203" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-199 ">    </div>
<div id="LC204" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-199 ">    <span class="pl-k">if</span> <span class="pl-kos">(</span><span class="pl-s1">device</span><span class="pl-kos">)</span> <span class="pl-kos">{</span></div>
<div id="LC205" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-199 ">        <span class="pl-s1">editingDeviceId</span> <span class="pl-c1">=</span> <span class="pl-s1">id</span><span class="pl-kos">;</span></div>
<div id="LC206" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-199 ">        <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'dialogTitle'</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-c1">textContent</span> <span class="pl-c1">=</span> <span class="pl-s">'Edit Device'</span><span class="pl-kos">;</span></div>
<div id="LC207" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-199 ">        <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'saveBtn'</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-c1">textContent</span> <span class="pl-c1">=</span> <span class="pl-s">'Save Changes'</span><span class="pl-kos">;</span></div>
<div id="LC208" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-199 ">        <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'deviceName'</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-c1">value</span> <span class="pl-c1">=</span> <span class="pl-s1">device</span><span class="pl-kos">.</span><span class="pl-c1">name</span><span class="pl-kos">;</span></div>
<div id="LC209" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-199 ">        <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'deviceType'</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-c1">value</span> <span class="pl-c1">=</span> <span class="pl-s1">device</span><span class="pl-kos">.</span><span class="pl-c1">type</span><span class="pl-kos">;</span></div>
<div id="LC210" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-199 ">        <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'deviceStatus'</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-c1">value</span> <span class="pl-c1">=</span> <span class="pl-s1">device</span><span class="pl-kos">.</span><span class="pl-c1">status</span><span class="pl-kos">;</span></div>
<div id="LC211" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-199 ">        <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'assignedUser'</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-c1">value</span> <span class="pl-c1">=</span> <span class="pl-s1">device</span><span class="pl-kos">.</span><span class="pl-c1">assignedUser</span><span class="pl-kos">;</span></div>
<div id="LC212" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-199 ">        <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'lastActiveDate'</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-c1">value</span> <span class="pl-c1">=</span> <span class="pl-s1">device</span><span class="pl-kos">.</span><span class="pl-c1">lastActiveDate</span><span class="pl-kos">;</span></div>
<div id="LC213" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-199 ">        <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'deviceDialog'</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-c1">style</span><span class="pl-kos">.</span><span class="pl-c1">display</span> <span class="pl-c1">=</span> <span class="pl-s">'flex'</span><span class="pl-kos">;</span></div>
<div id="LC214" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-199 ">    <span class="pl-kos">}</span></div>
<div id="LC215" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-kos">}</span></div>
<div id="LC216" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">
</div>
<div id="LC217" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-k">function</span> <span class="pl-en">handleDeviceSubmit</span><span class="pl-kos">(</span><span class="pl-s1">e</span><span class="pl-kos">)</span> <span class="pl-kos">{</span></div>
<div id="LC218" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-216 ">    <span class="pl-s1">e</span><span class="pl-kos">.</span><span class="pl-en">preventDefault</span><span class="pl-kos">(</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC219" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-216 ">    </div>
<div id="LC220" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-216 ">    <span class="pl-k">const</span> <span class="pl-s1">deviceData</span> <span class="pl-c1">=</span> <span class="pl-kos">{</span></div>
<div id="LC221" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-216 ">        <span class="pl-c1">name</span>: <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'deviceName'</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-c1">value</span><span class="pl-kos">,</span></div>
<div id="LC222" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-216 ">        <span class="pl-c1">type</span>: <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'deviceType'</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-c1">value</span><span class="pl-kos">,</span></div>
<div id="LC223" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-216 ">        <span class="pl-c1">status</span>: <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'deviceStatus'</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-c1">value</span><span class="pl-kos">,</span></div>
<div id="LC224" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-216 ">        <span class="pl-c1">assignedUser</span>: <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'assignedUser'</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-c1">value</span><span class="pl-kos">,</span></div>
<div id="LC225" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-216 ">        <span class="pl-c1">lastActiveDate</span>: <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'lastActiveDate'</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-c1">value</span><span class="pl-kos">,</span></div>
<div id="LC226" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-216 ">    <span class="pl-kos">}</span><span class="pl-kos">;</span></div>
<div id="LC227" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-216 ">
</div>
<div id="LC228" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-216 ">    <span class="pl-k">if</span> <span class="pl-kos">(</span><span class="pl-s1">editingDeviceId</span><span class="pl-kos">)</span> <span class="pl-kos">{</span></div>
<div id="LC229" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-216 ">        <span class="pl-en">updateDevice</span><span class="pl-kos">(</span><span class="pl-s1">editingDeviceId</span><span class="pl-kos">,</span> <span class="pl-s1">deviceData</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC230" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-216 ">        <span class="pl-en">showToast</span><span class="pl-kos">(</span><span class="pl-s">'Device updated successfully'</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC231" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-216 ">    <span class="pl-kos">}</span> <span class="pl-k">else</span> <span class="pl-kos">{</span></div>
<div id="LC232" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-216 ">        <span class="pl-en">addDevice</span><span class="pl-kos">(</span><span class="pl-s1">deviceData</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC233" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-216 ">        <span class="pl-en">showToast</span><span class="pl-kos">(</span><span class="pl-s">'Device added successfully'</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC234" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-216 ">    <span class="pl-kos">}</span></div>
<div id="LC235" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-216 ">
</div>
<div id="LC236" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-216 ">    <span class="pl-en">closeDeviceDialog</span><span class="pl-kos">(</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC237" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-216 ">    <span class="pl-en">loadDevices</span><span class="pl-kos">(</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC238" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-kos">}</span></div>
<div id="LC239" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">
</div>
<div id="LC240" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-k">function</span> <span class="pl-en">closeDeviceDialog</span><span class="pl-kos">(</span><span class="pl-kos">)</span> <span class="pl-kos">{</span></div></div>
<div class="react-no-virtualization-wrapper"><div id="LC241" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">    <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'deviceDialog'</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-c1">style</span><span class="pl-kos">.</span><span class="pl-c1">display</span> <span class="pl-c1">=</span> <span class="pl-s">'none'</span><span class="pl-kos">;</span></div>
<div id="LC242" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">    <span class="pl-s1">editingDeviceId</span> <span class="pl-c1">=</span> <span class="pl-c1">null</span><span class="pl-kos">;</span></div>
<div id="LC243" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-kos">}</span></div>
<div id="LC244" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">
</div>
<div id="LC245" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-k">let</span> <span class="pl-s1">deleteDeviceId</span> <span class="pl-c1">=</span> <span class="pl-c1">null</span><span class="pl-kos">;</span></div>
<div id="LC246" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">
</div>
<div id="LC247" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-k">function</span> <span class="pl-en">openDeleteDialog</span><span class="pl-kos">(</span><span class="pl-s1">id</span><span class="pl-kos">,</span> <span class="pl-s1">name</span><span class="pl-kos">)</span> <span class="pl-kos">{</span></div>
<div id="LC248" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-246 ">    <span class="pl-s1">deleteDeviceId</span> <span class="pl-c1">=</span> <span class="pl-s1">id</span><span class="pl-kos">;</span></div>
<div id="LC249" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-246 ">    <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'deleteDeviceName'</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-c1">textContent</span> <span class="pl-c1">=</span> <span class="pl-s1">name</span><span class="pl-kos">;</span></div>
<div id="LC250" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-246 ">    <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'deleteDialog'</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-c1">style</span><span class="pl-kos">.</span><span class="pl-c1">display</span> <span class="pl-c1">=</span> <span class="pl-s">'flex'</span><span class="pl-kos">;</span></div>
<div id="LC251" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-kos">}</span></div>
<div id="LC252" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">
</div>
<div id="LC253" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-k">function</span> <span class="pl-en">closeDeleteDialog</span><span class="pl-kos">(</span><span class="pl-kos">)</span> <span class="pl-kos">{</span></div>
<div id="LC254" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">    <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'deleteDialog'</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-c1">style</span><span class="pl-kos">.</span><span class="pl-c1">display</span> <span class="pl-c1">=</span> <span class="pl-s">'none'</span><span class="pl-kos">;</span></div>
<div id="LC255" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">    <span class="pl-s1">deleteDeviceId</span> <span class="pl-c1">=</span> <span class="pl-c1">null</span><span class="pl-kos">;</span></div>
<div id="LC256" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-kos">}</span></div>
<div id="LC257" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">
</div>
<div id="LC258" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-k">function</span> <span class="pl-en">confirmDelete</span><span class="pl-kos">(</span><span class="pl-kos">)</span> <span class="pl-kos">{</span></div>
<div id="LC259" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-257 ">    <span class="pl-k">if</span> <span class="pl-kos">(</span><span class="pl-s1">deleteDeviceId</span><span class="pl-kos">)</span> <span class="pl-kos">{</span></div>
<div id="LC260" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-257 ">        <span class="pl-en">deleteDevice</span><span class="pl-kos">(</span><span class="pl-s1">deleteDeviceId</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC261" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-257 ">        <span class="pl-en">showToast</span><span class="pl-kos">(</span><span class="pl-s">'Device deleted successfully'</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC262" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-257 ">        <span class="pl-en">loadDevices</span><span class="pl-kos">(</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC263" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-257 ">        <span class="pl-en">closeDeleteDialog</span><span class="pl-kos">(</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC264" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-257 ">    <span class="pl-kos">}</span></div>
<div id="LC265" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-kos">}</span></div>
<div id="LC266" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">
</div>
<div id="LC267" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">
</div>
<div id="LC268" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-k">function</span> <span class="pl-en">getUsers</span><span class="pl-kos">(</span><span class="pl-kos">)</span> <span class="pl-kos">{</span></div>
<div id="LC269" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">    <span class="pl-k">const</span> <span class="pl-s1">data</span> <span class="pl-c1">=</span> <span class="pl-s1">localStorage</span><span class="pl-kos">.</span><span class="pl-en">getItem</span><span class="pl-kos">(</span><span class="pl-c1">USERS_KEY</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC270" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">    <span class="pl-k">return</span> <span class="pl-s1">data</span> ? <span class="pl-c1">JSON</span><span class="pl-kos">.</span><span class="pl-en">parse</span><span class="pl-kos">(</span><span class="pl-s1">data</span><span class="pl-kos">)</span> : <span class="pl-kos">[</span><span class="pl-kos">]</span><span class="pl-kos">;</span></div>
<div id="LC271" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-kos">}</span></div>
<div id="LC272" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">
</div>
<div id="LC273" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-k">function</span> <span class="pl-en">getAllDevices</span><span class="pl-kos">(</span><span class="pl-kos">)</span> <span class="pl-kos">{</span></div>
<div id="LC274" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">    <span class="pl-k">const</span> <span class="pl-s1">data</span> <span class="pl-c1">=</span> <span class="pl-s1">localStorage</span><span class="pl-kos">.</span><span class="pl-en">getItem</span><span class="pl-kos">(</span><span class="pl-c1">DEVICES_KEY</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC275" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">    <span class="pl-k">return</span> <span class="pl-s1">data</span> ? <span class="pl-c1">JSON</span><span class="pl-kos">.</span><span class="pl-en">parse</span><span class="pl-kos">(</span><span class="pl-s1">data</span><span class="pl-kos">)</span> : <span class="pl-kos">[</span><span class="pl-kos">]</span><span class="pl-kos">;</span></div>
<div id="LC276" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-kos">}</span></div>
<div id="LC277" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">
</div>
<div id="LC278" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-k">function</span> <span class="pl-en">getUserDevices</span><span class="pl-kos">(</span><span class="pl-kos">)</span> <span class="pl-kos">{</span></div>
<div id="LC279" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-277 ">    <span class="pl-k">if</span> <span class="pl-kos">(</span><span class="pl-c1">!</span><span class="pl-s1">currentUser</span><span class="pl-kos">)</span> <span class="pl-k">return</span> <span class="pl-kos">[</span><span class="pl-kos">]</span><span class="pl-kos">;</span></div>
<div id="LC280" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-277 ">    <span class="pl-k">const</span> <span class="pl-s1">allDevices</span> <span class="pl-c1">=</span> <span class="pl-en">getAllDevices</span><span class="pl-kos">(</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC281" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-277 ">    <span class="pl-k">return</span> <span class="pl-s1">allDevices</span><span class="pl-kos">.</span><span class="pl-en">filter</span><span class="pl-kos">(</span><span class="pl-s1">d</span> <span class="pl-c1">=&gt;</span> <span class="pl-s1">d</span><span class="pl-kos">.</span><span class="pl-c1">userId</span> <span class="pl-c1">===</span> <span class="pl-s1">currentUser</span><span class="pl-kos">.</span><span class="pl-c1">id</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC282" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-kos">}</span></div>
<div id="LC283" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">
</div>
<div id="LC284" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-k">function</span> <span class="pl-en">addDevice</span><span class="pl-kos">(</span><span class="pl-s1">deviceData</span><span class="pl-kos">)</span> <span class="pl-kos">{</span></div>
<div id="LC285" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-283 ">    <span class="pl-k">const</span> <span class="pl-s1">allDevices</span> <span class="pl-c1">=</span> <span class="pl-en">getAllDevices</span><span class="pl-kos">(</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC286" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-283 ">    <span class="pl-k">const</span> <span class="pl-s1">newDevice</span> <span class="pl-c1">=</span> <span class="pl-kos">{</span></div>
<div id="LC287" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-283 ">        <span class="pl-c1">id</span>: <span class="pl-v">Date</span><span class="pl-kos">.</span><span class="pl-en">now</span><span class="pl-kos">(</span><span class="pl-kos">)</span><span class="pl-kos">.</span><span class="pl-en">toString</span><span class="pl-kos">(</span><span class="pl-kos">)</span><span class="pl-kos">,</span></div>
<div id="LC288" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-283 ">        ...<span class="pl-s1">deviceData</span><span class="pl-kos">,</span></div>
<div id="LC289" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-283 ">        <span class="pl-c1">userId</span>: <span class="pl-s1">currentUser</span><span class="pl-kos">.</span><span class="pl-c1">id</span></div>
<div id="LC290" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-283 ">    <span class="pl-kos">}</span><span class="pl-kos">;</span></div>
<div id="LC291" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-283 ">    <span class="pl-s1">allDevices</span><span class="pl-kos">.</span><span class="pl-en">push</span><span class="pl-kos">(</span><span class="pl-s1">newDevice</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC292" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-283 ">    <span class="pl-s1">localStorage</span><span class="pl-kos">.</span><span class="pl-en">setItem</span><span class="pl-kos">(</span><span class="pl-c1">DEVICES_KEY</span><span class="pl-kos">,</span> <span class="pl-c1">JSON</span><span class="pl-kos">.</span><span class="pl-en">stringify</span><span class="pl-kos">(</span><span class="pl-s1">allDevices</span><span class="pl-kos">)</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC293" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-kos">}</span></div>
<div id="LC294" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">
</div>
<div id="LC295" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-k">function</span> <span class="pl-en">updateDevice</span><span class="pl-kos">(</span><span class="pl-s1">id</span><span class="pl-kos">,</span> <span class="pl-s1">updates</span><span class="pl-kos">)</span> <span class="pl-kos">{</span></div>
<div id="LC296" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-294 ">    <span class="pl-k">const</span> <span class="pl-s1">allDevices</span> <span class="pl-c1">=</span> <span class="pl-en">getAllDevices</span><span class="pl-kos">(</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC297" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-294 ">    <span class="pl-k">const</span> <span class="pl-s1">index</span> <span class="pl-c1">=</span> <span class="pl-s1">allDevices</span><span class="pl-kos">.</span><span class="pl-en">findIndex</span><span class="pl-kos">(</span><span class="pl-s1">d</span> <span class="pl-c1">=&gt;</span> <span class="pl-s1">d</span><span class="pl-kos">.</span><span class="pl-c1">id</span> <span class="pl-c1">===</span> <span class="pl-s1">id</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC298" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-294 ">    <span class="pl-k">if</span> <span class="pl-kos">(</span><span class="pl-s1">index</span> <span class="pl-c1">!==</span> <span class="pl-c1">-</span><span class="pl-c1">1</span><span class="pl-kos">)</span> <span class="pl-kos">{</span></div>
<div id="LC299" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-294 ">        <span class="pl-s1">allDevices</span><span class="pl-kos">[</span><span class="pl-s1">index</span><span class="pl-kos">]</span> <span class="pl-c1">=</span> <span class="pl-kos">{</span> ...<span class="pl-s1">allDevices</span><span class="pl-kos">[</span><span class="pl-s1">index</span><span class="pl-kos">]</span><span class="pl-kos">,</span> ...<span class="pl-s1">updates</span> <span class="pl-kos">}</span><span class="pl-kos">;</span></div>
<div id="LC300" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-294 ">        <span class="pl-s1">localStorage</span><span class="pl-kos">.</span><span class="pl-en">setItem</span><span class="pl-kos">(</span><span class="pl-c1">DEVICES_KEY</span><span class="pl-kos">,</span> <span class="pl-c1">JSON</span><span class="pl-kos">.</span><span class="pl-en">stringify</span><span class="pl-kos">(</span><span class="pl-s1">allDevices</span><span class="pl-kos">)</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div></div>
<div class="react-no-virtualization-wrapper"><div id="LC301" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-294 ">    <span class="pl-kos">}</span></div>
<div id="LC302" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-kos">}</span></div>
<div id="LC303" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">
</div>
<div id="LC304" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-k">function</span> <span class="pl-en">deleteDevice</span><span class="pl-kos">(</span><span class="pl-s1">id</span><span class="pl-kos">)</span> <span class="pl-kos">{</span></div>
<div id="LC305" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-303 ">    <span class="pl-k">const</span> <span class="pl-s1">allDevices</span> <span class="pl-c1">=</span> <span class="pl-en">getAllDevices</span><span class="pl-kos">(</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC306" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-303 ">    <span class="pl-k">const</span> <span class="pl-s1">filtered</span> <span class="pl-c1">=</span> <span class="pl-s1">allDevices</span><span class="pl-kos">.</span><span class="pl-en">filter</span><span class="pl-kos">(</span><span class="pl-s1">d</span> <span class="pl-c1">=&gt;</span> <span class="pl-s1">d</span><span class="pl-kos">.</span><span class="pl-c1">id</span> <span class="pl-c1">!==</span> <span class="pl-s1">id</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC307" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-303 ">    <span class="pl-s1">localStorage</span><span class="pl-kos">.</span><span class="pl-en">setItem</span><span class="pl-kos">(</span><span class="pl-c1">DEVICES_KEY</span><span class="pl-kos">,</span> <span class="pl-c1">JSON</span><span class="pl-kos">.</span><span class="pl-en">stringify</span><span class="pl-kos">(</span><span class="pl-s1">filtered</span><span class="pl-kos">)</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC308" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-kos">}</span></div>
<div id="LC309" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">
</div>
<div id="LC310" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div ">
</div>
<div id="LC311" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-k">function</span> <span class="pl-en">showToast</span><span class="pl-kos">(</span><span class="pl-s1">message</span><span class="pl-kos">,</span> <span class="pl-s1">isError</span> <span class="pl-c1">=</span> <span class="pl-c1">false</span><span class="pl-kos">)</span> <span class="pl-kos">{</span></div>
<div id="LC312" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-310 ">    <span class="pl-k">const</span> <span class="pl-s1">toast</span> <span class="pl-c1">=</span> <span class="pl-smi">document</span><span class="pl-kos">.</span><span class="pl-en">getElementById</span><span class="pl-kos">(</span><span class="pl-s">'toast'</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC313" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-310 ">    <span class="pl-s1">toast</span><span class="pl-kos">.</span><span class="pl-c1">textContent</span> <span class="pl-c1">=</span> <span class="pl-s1">message</span><span class="pl-kos">;</span></div>
<div id="LC314" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-310 ">    <span class="pl-s1">toast</span><span class="pl-kos">.</span><span class="pl-c1">style</span><span class="pl-kos">.</span><span class="pl-c1">background</span> <span class="pl-c1">=</span> <span class="pl-s1">isError</span> ? <span class="pl-s">'#ef4444'</span> : <span class="pl-s">'#1e293b'</span><span class="pl-kos">;</span></div>
<div id="LC315" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-310 ">    <span class="pl-s1">toast</span><span class="pl-kos">.</span><span class="pl-c1">classList</span><span class="pl-kos">.</span><span class="pl-en">add</span><span class="pl-kos">(</span><span class="pl-s">'show'</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC316" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-310 ">    </div>
<div id="LC317" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-310 ">    <span class="pl-en">setTimeout</span><span class="pl-kos">(</span><span class="pl-kos">(</span><span class="pl-kos">)</span> <span class="pl-c1">=&gt;</span> <span class="pl-kos">{</span></div>
<div id="LC318" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-310 ">        <span class="pl-s1">toast</span><span class="pl-kos">.</span><span class="pl-c1">classList</span><span class="pl-kos">.</span><span class="pl-en">remove</span><span class="pl-kos">(</span><span class="pl-s">'show'</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC319" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div child-of-line-310 ">    <span class="pl-kos">}</span><span class="pl-kos">,</span> <span class="pl-c1">3000</span><span class="pl-kos">)</span><span class="pl-kos">;</span></div>
<div id="LC320" class="react-code-text react-code-line-contents-no-virtualization react-file-line html-div "><span class="pl-kos">}</span></div></div></div><div class="Box-sc-62in7e-0 hCAItO symbol-highlight react-code-text" data-testid="sticky-line-observer"></div><div class="Box-sc-62in7e-0 jyQcnD symbol-highlight react-code-text" data-testid="sticky-line-observer"></div><div class="Box-sc-62in7e-0 idzPCV symbol-highlight react-code-text" data-testid="sticky-line-observer"></div><div class="Box-sc-62in7e-0 dfNEFe symbol-highlight react-code-text" data-testid="sticky-line-observer"></div><div class="Box-sc-62in7e-0 hUlKUa symbol-highlight react-code-text" data-testid="sticky-line-observer"></div><div class="Box-sc-62in7e-0 igEspl symbol-highlight react-code-text" data-testid="sticky-line-observer"></div><div class="Box-sc-62in7e-0 lmGYef symbol-highlight react-code-text" data-testid="sticky-line-observer"></div><div class="Box-sc-62in7e-0 gbwIue symbol-highlight react-code-text" data-testid="sticky-line-observer"></div><div class="Box-sc-62in7e-0 hZCVQg symbol-highlight react-code-text" data-testid="sticky-line-observer"></div><div class="Box-sc-62in7e-0 kHuJVc symbol-highlight react-code-text" data-testid="sticky-line-observer"></div><div class="Box-sc-62in7e-0 iSzdlj symbol-highlight react-code-text" data-testid="sticky-line-observer"></div><div class="Box-sc-62in7e-0 Opxvl symbol-highlight react-code-text" data-testid="sticky-line-observer"></div><div class="Box-sc-62in7e-0 jZGmeK symbol-highlight react-code-text" data-testid="sticky-line-observer"></div><div class="Box-sc-62in7e-0 gKLqoy symbol-highlight react-code-text" data-testid="sticky-line-observer"></div><div class="Box-sc-62in7e-0 gyouVj symbol-highlight react-code-text" data-testid="sticky-line-observer"></div><div class="Box-sc-62in7e-0 kklQkX symbol-highlight react-code-text" data-testid="sticky-line-observer"></div><div class="Box-sc-62in7e-0 bsLvle symbol-highlight react-code-text" data-testid="sticky-line-observer"></div><div class="Box-sc-62in7e-0 kAhcGD symbol-highlight react-code-text" data-testid="sticky-line-observer"></div></div><button hidden="" data-hotkey="Control+a"></button></div></div><div class="Box-sc-62in7e-0 hDQBwb"><div class="Box-sc-62in7e-0 gTWPGX"></div></div></div></div><div id="copilot-button-container"></div></div><div id="highlighted-line-menu-container"></div></div></div></section></div></div></div> <!-- --> <!-- --> </div></div></div></div></div></div></div><div id="find-result-marks-container" class="Box-sc-62in7e-0 vdPNv"></div><button hidden="" data-testid="" data-hotkey-scope="read-only-cursor-text-area" data-hotkey="Control+F6,Control+Shift+F6"></button><button hidden="" data-hotkey="Control+F6,Control+Shift+F6"></button></div> <!-- --> <!-- --> <script type="application/json" id="__PRIMER_DATA_:R0:__">{"resolvedServerColorMode":"day"}</script></div>
</react-app>




  </div>

</turbo-frame>

    </main>
  </div>

  </div>

          <footer class="footer pt-8 pb-6 f6 color-fg-muted p-responsive" role="contentinfo" hidden="">
  <h2 class="sr-only">Footer</h2>

  


  <div class="d-flex flex-justify-center flex-items-center flex-column-reverse flex-lg-row flex-wrap flex-lg-nowrap">
    <div class="d-flex flex-items-center flex-shrink-0 mx-2">
      <a aria-label="GitHub Homepage" class="footer-octicon mr-2" href="https://github.com/">
        <svg aria-hidden="true" height="24" viewBox="0 0 24 24" version="1.1" width="24" data-view-component="true" class="octicon octicon-mark-github">
    <path d="M12 1C5.923 1 1 5.923 1 12c0 4.867 3.149 8.979 7.521 10.436.55.096.756-.233.756-.522 0-.262-.013-1.128-.013-2.049-2.764.509-3.479-.674-3.699-1.292-.124-.317-.66-1.293-1.127-1.554-.385-.207-.936-.715-.014-.729.866-.014 1.485.797 1.691 1.128.99 1.663 2.571 1.196 3.204.907.096-.715.385-1.196.701-1.471-2.448-.275-5.005-1.224-5.005-5.432 0-1.196.426-2.186 1.128-2.956-.111-.275-.496-1.402.11-2.915 0 0 .921-.288 3.024 1.128a10.193 10.193 0 0 1 2.75-.371c.936 0 1.871.123 2.75.371 2.104-1.43 3.025-1.128 3.025-1.128.605 1.513.221 2.64.111 2.915.701.77 1.127 1.747 1.127 2.956 0 4.222-2.571 5.157-5.019 5.432.399.344.743 1.004.743 2.035 0 1.471-.014 2.654-.014 3.025 0 .289.206.632.756.522C19.851 20.979 23 16.854 23 12c0-6.077-4.922-11-11-11Z"></path>
</svg>
</a>
      <span>
        © 2025 GitHub,&nbsp;Inc.
      </span>
    </div>

    <nav aria-label="Footer">
      <h3 class="sr-only" id="sr-footer-heading">Footer navigation</h3>

      <ul class="list-style-none d-flex flex-justify-center flex-wrap mb-2 mb-lg-0" aria-labelledby="sr-footer-heading">

          <li class="mx-2">
            <a data-analytics-event="{&quot;category&quot;:&quot;Footer&quot;,&quot;action&quot;:&quot;go to Terms&quot;,&quot;label&quot;:&quot;text:terms&quot;}" href="https://docs.github.com/site-policy/github-terms/github-terms-of-service" data-view-component="true" class="Link--secondary Link">Terms</a>
          </li>

          <li class="mx-2">
            <a data-analytics-event="{&quot;category&quot;:&quot;Footer&quot;,&quot;action&quot;:&quot;go to privacy&quot;,&quot;label&quot;:&quot;text:privacy&quot;}" href="https://docs.github.com/site-policy/privacy-policies/github-privacy-statement" data-view-component="true" class="Link--secondary Link">Privacy</a>
          </li>

          <li class="mx-2">
            <a data-analytics-event="{&quot;category&quot;:&quot;Footer&quot;,&quot;action&quot;:&quot;go to security&quot;,&quot;label&quot;:&quot;text:security&quot;}" href="https://github.com/security" data-view-component="true" class="Link--secondary Link">Security</a>
          </li>

          <li class="mx-2">
            <a data-analytics-event="{&quot;category&quot;:&quot;Footer&quot;,&quot;action&quot;:&quot;go to status&quot;,&quot;label&quot;:&quot;text:status&quot;}" href="https://www.githubstatus.com/" data-view-component="true" class="Link--secondary Link">Status</a>
          </li>

          <li class="mx-2">
            <a data-analytics-event="{&quot;category&quot;:&quot;Footer&quot;,&quot;action&quot;:&quot;go to community&quot;,&quot;label&quot;:&quot;text:community&quot;}" href="https://github.community/" data-view-component="true" class="Link--secondary Link">Community</a>
          </li>

          <li class="mx-2">
            <a data-analytics-event="{&quot;category&quot;:&quot;Footer&quot;,&quot;action&quot;:&quot;go to docs&quot;,&quot;label&quot;:&quot;text:docs&quot;}" href="https://docs.github.com/" data-view-component="true" class="Link--secondary Link">Docs</a>
          </li>

          <li class="mx-2">
            <a data-analytics-event="{&quot;category&quot;:&quot;Footer&quot;,&quot;action&quot;:&quot;go to contact&quot;,&quot;label&quot;:&quot;text:contact&quot;}" href="https://support.github.com/?tags=dotcom-footer" data-view-component="true" class="Link--secondary Link">Contact</a>
          </li>

          <li class="mx-2">
  <cookie-consent-link data-catalyst="">
    <button type="button" class="Link--secondary underline-on-hover border-0 p-0 color-bg-transparent" data-action="click:cookie-consent-link#showConsentManagement" data-analytics-event="{&quot;location&quot;:&quot;footer&quot;,&quot;action&quot;:&quot;cookies&quot;,&quot;context&quot;:&quot;subfooter&quot;,&quot;tag&quot;:&quot;link&quot;,&quot;label&quot;:&quot;cookies_link_subfooter_footer&quot;}">
       Manage cookies
    </button>
  </cookie-consent-link>
</li>

<li class="mx-2">
  <cookie-consent-link data-catalyst="">
    <button type="button" class="Link--secondary underline-on-hover border-0 p-0 color-bg-transparent text-left" data-action="click:cookie-consent-link#showConsentManagement" data-analytics-event="{&quot;location&quot;:&quot;footer&quot;,&quot;action&quot;:&quot;dont_share_info&quot;,&quot;context&quot;:&quot;subfooter&quot;,&quot;tag&quot;:&quot;link&quot;,&quot;label&quot;:&quot;dont_share_info_link_subfooter_footer&quot;}">
      Do not share my personal information
    </button>
  </cookie-consent-link>
</li>

      </ul>
    </nav>
  </div>
</footer>



    <ghcc-consent id="ghcc" class="position-fixed bottom-0 left-0" style="z-index: 999999" data-locale="en" data-initial-cookie-consent-allowed="" data-cookie-consent-required="false" data-catalyst=""></ghcc-consent>




  <div id="ajax-error-message" class="ajax-error-message flash flash-error" hidden="">
    <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-alert">
    <path d="M6.457 1.047c.659-1.234 2.427-1.234 3.086 0l6.082 11.378A1.75 1.75 0 0 1 14.082 15H1.918a1.75 1.75 0 0 1-1.543-2.575Zm1.763.707a.25.25 0 0 0-.44 0L1.698 13.132a.25.25 0 0 0 .22.368h12.164a.25.25 0 0 0 .22-.368Zm.53 3.996v2.5a.75.75 0 0 1-1.5 0v-2.5a.75.75 0 0 1 1.5 0ZM9 11a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z"></path>
</svg>
    <button type="button" class="flash-close js-ajax-error-dismiss" aria-label="Dismiss error">
      <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" class="octicon octicon-x">
    <path d="M3.72 3.72a.75.75 0 0 1 1.06 0L8 6.94l3.22-3.22a.749.749 0 0 1 1.275.326.749.749 0 0 1-.215.734L9.06 8l3.22 3.22a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215L8 9.06l-3.22 3.22a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042L6.94 8 3.72 4.78a.75.75 0 0 1 0-1.06Z"></path>
</svg>
    </button>
    You can’t perform that action at this time.
  </div>

    <template id="site-details-dialog"></template>

    <div class="Popover js-hovercard-content position-absolute" style="display: none; outline: none;">
  <div class="Popover-message Popover-message--bottom-left Popover-message--large Box color-shadow-large" style="width:360px;"></div>
</div>

    <template id="snippet-clipboard-copy-button"></template>
<template id="snippet-clipboard-copy-button-unpositioned"></template>


    <style>
      .user-mention[href$="/lizamiebenzal79-gif"] {
        color: var(--color-user-mention-fg);
        background-color: var(--bgColor-attention-muted, var(--color-attention-subtle));
        border-radius: 2px;
        margin-left: -2px;
        margin-right: -2px;
      }
      .user-mention[href$="/lizamiebenzal79-gif"]:before,
      .user-mention[href$="/lizamiebenzal79-gif"]:after {
        content: '';
        display: inline-block;
        width: 2px;
      }
    </style>


    </div>
    <div id="js-global-screen-reader-notice" class="sr-only mt-n1" aria-live="polite" aria-atomic="true">DAP/script.js at main · karl-sketch/DAP</div>
    <div id="js-global-screen-reader-notice-assertive" class="sr-only mt-n1" aria-live="assertive" aria-atomic="true"></div>
  


<div class="sr-only mt-n1" id="screenReaderAnnouncementDiv" role="alert" data-testid="screenReaderAnnouncement" aria-live="assertive">&nbsp;</div><live-region><template shadowrootmode="open">
<style>
:host {
  border: 0;
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  white-space: nowrap;
  width: 1px;
}
</style>
<div id="polite" aria-live="polite" aria-atomic="true">Copied!</div>
<div id="assertive" aria-live="assertive" aria-atomic="true"></div>
</template></live-region></body></html>