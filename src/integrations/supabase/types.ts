export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      actions: {
        Row: {
          accepted_at: string | null
          area: Database["public"]["Enums"]["action_area"] | null
          assigned_at: string | null
          assignee_person_id: string | null
          assignment_note: string | null
          assignment_status: string
          client: string | null
          created_at: string
          done: boolean
          done_at: string | null
          due_date: string | null
          entry_date: string
          id: string
          kind: string
          notes: string | null
          position: number
          production_id: string | null
          requester_user_id: string | null
          status: string
          subarea: string | null
          subject_id: string | null
          subject_type:
            | Database["public"]["Enums"]["calendar_subject_type"]
            | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          area?: Database["public"]["Enums"]["action_area"] | null
          assigned_at?: string | null
          assignee_person_id?: string | null
          assignment_note?: string | null
          assignment_status?: string
          client?: string | null
          created_at?: string
          done?: boolean
          done_at?: string | null
          due_date?: string | null
          entry_date?: string
          id?: string
          kind?: string
          notes?: string | null
          position?: number
          production_id?: string | null
          requester_user_id?: string | null
          status?: string
          subarea?: string | null
          subject_id?: string | null
          subject_type?:
            | Database["public"]["Enums"]["calendar_subject_type"]
            | null
          title: string
          updated_at?: string
        }
        Update: {
          accepted_at?: string | null
          area?: Database["public"]["Enums"]["action_area"] | null
          assigned_at?: string | null
          assignee_person_id?: string | null
          assignment_note?: string | null
          assignment_status?: string
          client?: string | null
          created_at?: string
          done?: boolean
          done_at?: string | null
          due_date?: string | null
          entry_date?: string
          id?: string
          kind?: string
          notes?: string | null
          position?: number
          production_id?: string | null
          requester_user_id?: string | null
          status?: string
          subarea?: string | null
          subject_id?: string | null
          subject_type?:
            | Database["public"]["Enums"]["calendar_subject_type"]
            | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "actions_assignee_person_id_fkey"
            columns: ["assignee_person_id"]
            isOneToOne: false
            referencedRelation: "ic_team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "actions_assignee_person_id_fkey"
            columns: ["assignee_person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "actions_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "actions_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions_roster_view"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_actions: {
        Row: {
          agent_person_id: string
          created_at: string
          decided_at: string | null
          decided_by_user_id: string | null
          decision_notes: string | null
          error_message: string | null
          id: string
          payload: NonNullable<Json>
          requested_at: string
          requested_by_user_id: string | null
          resulting_entity_id: string | null
          resulting_entity_kind: string | null
          status: Database["public"]["Enums"]["agent_action_status"]
          summary: string | null
          tool_name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agent_person_id: string
          created_at?: string
          decided_at?: string | null
          decided_by_user_id?: string | null
          decision_notes?: string | null
          error_message?: string | null
          id?: string
          payload?: NonNullable<Json>
          requested_at?: string
          requested_by_user_id?: string | null
          resulting_entity_id?: string | null
          resulting_entity_kind?: string | null
          status?: Database["public"]["Enums"]["agent_action_status"]
          summary?: string | null
          tool_name: string
          updated_at?: string
        }
        Update: {
          agent_person_id?: string
          created_at?: string
          decided_at?: string | null
          decided_by_user_id?: string | null
          decision_notes?: string | null
          error_message?: string | null
          id?: string
          payload?: NonNullable<Json>
          requested_at?: string
          requested_by_user_id?: string | null
          resulting_entity_id?: string | null
          resulting_entity_kind?: string | null
          status?: Database["public"]["Enums"]["agent_action_status"]
          summary?: string | null
          tool_name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "agent_actions_agent_person_id_fkey"
            columns: ["agent_person_id"]
            isOneToOne: false
            referencedRelation: "ic_team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agent_actions_agent_person_id_fkey"
            columns: ["agent_person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_tools: {
        Row: {
          agent_person_id: string
          created_at: string
          enabled: boolean
          tool_name: string
        }
        ComputedFields: never
        Insert: {
          agent_person_id: string
          created_at?: string
          enabled?: boolean
          tool_name: string
        }
        Update: {
          agent_person_id?: string
          created_at?: string
          enabled?: boolean
          tool_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "agent_tools_agent_person_id_fkey"
            columns: ["agent_person_id"]
            isOneToOne: false
            referencedRelation: "ic_team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agent_tools_agent_person_id_fkey"
            columns: ["agent_person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
        ]
      }
      app_page_visits: {
        Row: {
          duration_seconds: number
          email: string | null
          id: string
          path: string
          started_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          duration_seconds?: number
          email?: string | null
          id?: string
          path: string
          started_at?: string
          user_id?: string
        }
        Update: {
          duration_seconds?: number
          email?: string | null
          id?: string
          path?: string
          started_at?: string
          user_id?: string
        }
        Relationships: []
      }
      audit_log: {
        Row: {
          action: string
          actor_id: string | null
          changed_fields: string[]
          created_at: string
          id: string
          new_values: Json | null
          old_values: Json | null
          record_id: string | null
          table_name: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          changed_fields?: string[]
          created_at?: string
          id?: string
          new_values?: Json | null
          old_values?: Json | null
          record_id?: string | null
          table_name: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          changed_fields?: string[]
          created_at?: string
          id?: string
          new_values?: Json | null
          old_values?: Json | null
          record_id?: string | null
          table_name?: string
        }
        Relationships: []
      }
      av_genres: {
        Row: {
          id: string
          label_ca: string | null
          label_en: string | null
          label_es: string
          position: number
          slug: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          label_ca?: string | null
          label_en?: string | null
          label_es: string
          position?: number
          slug: string
        }
        Update: {
          id?: string
          label_ca?: string | null
          label_en?: string | null
          label_es?: string
          position?: number
          slug?: string
        }
        Relationships: []
      }
      billing_invoices: {
        Row: {
          amount: number
          client_name: string | null
          concept: string | null
          created_at: string
          created_by: string | null
          due_date: string | null
          id: string
          invoice_number: string | null
          issue_date: string
          last_edited_by: string | null
          notes: string | null
          order_id: string | null
          order_item_id: string | null
          paid_date: string | null
          pdf_path: string | null
          period_month: number | null
          period_year: number | null
          production_id: string | null
          production_title: string | null
          representative_name: string | null
          sprint_id: string | null
          status: Database["public"]["Enums"]["billing_invoice_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          client_name?: string | null
          concept?: string | null
          created_at?: string
          created_by?: string | null
          due_date?: string | null
          id?: string
          invoice_number?: string | null
          issue_date?: string
          last_edited_by?: string | null
          notes?: string | null
          order_id?: string | null
          order_item_id?: string | null
          paid_date?: string | null
          pdf_path?: string | null
          period_month?: number | null
          period_year?: number | null
          production_id?: string | null
          production_title?: string | null
          representative_name?: string | null
          sprint_id?: string | null
          status?: Database["public"]["Enums"]["billing_invoice_status"]
          updated_at?: string
        }
        Update: {
          amount?: number
          client_name?: string | null
          concept?: string | null
          created_at?: string
          created_by?: string | null
          due_date?: string | null
          id?: string
          invoice_number?: string | null
          issue_date?: string
          last_edited_by?: string | null
          notes?: string | null
          order_id?: string | null
          order_item_id?: string | null
          paid_date?: string | null
          pdf_path?: string | null
          period_month?: number | null
          period_year?: number | null
          production_id?: string | null
          production_title?: string | null
          representative_name?: string | null
          sprint_id?: string | null
          status?: Database["public"]["Enums"]["billing_invoice_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "billing_invoices_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "billing_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "billing_invoices_order_item_id_fkey"
            columns: ["order_item_id"]
            isOneToOne: false
            referencedRelation: "billing_order_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "billing_invoices_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "billing_invoices_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions_roster_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "billing_invoices_sprint_id_fkey"
            columns: ["sprint_id"]
            isOneToOne: false
            referencedRelation: "production_billing_sprints"
            referencedColumns: ["id"]
          },
        ]
      }
      billing_manual_lines: {
        Row: {
          client_name: string | null
          commission_amount: number | null
          commission_pct: number | null
          concept: string
          created_at: string
          created_by: string
          id: string
          invoice_reference: string | null
          invoice_url: string | null
          invoiced_date: string | null
          last_edited_by: string | null
          notes: string | null
          paid_date: string | null
          planned_invoice_date: string | null
          representative_amount: number | null
          representative_due_date: string | null
          representative_name: string | null
          status: Database["public"]["Enums"]["billing_sprint_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_name?: string | null
          commission_amount?: number | null
          commission_pct?: number | null
          concept: string
          created_at?: string
          created_by: string
          id?: string
          invoice_reference?: string | null
          invoice_url?: string | null
          invoiced_date?: string | null
          last_edited_by?: string | null
          notes?: string | null
          paid_date?: string | null
          planned_invoice_date?: string | null
          representative_amount?: number | null
          representative_due_date?: string | null
          representative_name?: string | null
          status?: Database["public"]["Enums"]["billing_sprint_status"]
          updated_at?: string
        }
        Update: {
          client_name?: string | null
          commission_amount?: number | null
          commission_pct?: number | null
          concept?: string
          created_at?: string
          created_by?: string
          id?: string
          invoice_reference?: string | null
          invoice_url?: string | null
          invoiced_date?: string | null
          last_edited_by?: string | null
          notes?: string | null
          paid_date?: string | null
          planned_invoice_date?: string | null
          representative_amount?: number | null
          representative_due_date?: string | null
          representative_name?: string | null
          status?: Database["public"]["Enums"]["billing_sprint_status"]
          updated_at?: string
        }
        Relationships: []
      }
      billing_order_events: {
        Row: {
          actor_email: string | null
          actor_user_id: string | null
          created_at: string
          details: NonNullable<Json>
          event_type: string
          id: string
          order_id: string
        }
        ComputedFields: never
        Insert: {
          actor_email?: string | null
          actor_user_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          event_type: string
          id?: string
          order_id: string
        }
        Update: {
          actor_email?: string | null
          actor_user_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          event_type?: string
          id?: string
          order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "billing_order_events_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "billing_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      billing_order_items: {
        Row: {
          client_name: string | null
          commission_amount: number
          commission_pct: number | null
          concept: string
          contract_id: string | null
          created_at: string
          id: string
          invoice_reference: string | null
          notes: string | null
          order_id: string
          planned_invoice_date: string | null
          position: number
          production_id: string | null
          production_title: string | null
          representative_amount: number | null
          representative_due_date: string | null
          representative_name: string | null
          snapshot: NonNullable<Json>
          sprint_id: string | null
        }
        ComputedFields: never
        Insert: {
          client_name?: string | null
          commission_amount: number
          commission_pct?: number | null
          concept: string
          contract_id?: string | null
          created_at?: string
          id?: string
          invoice_reference?: string | null
          notes?: string | null
          order_id: string
          planned_invoice_date?: string | null
          position?: number
          production_id?: string | null
          production_title?: string | null
          representative_amount?: number | null
          representative_due_date?: string | null
          representative_name?: string | null
          snapshot?: NonNullable<Json>
          sprint_id?: string | null
        }
        Update: {
          client_name?: string | null
          commission_amount?: number
          commission_pct?: number | null
          concept?: string
          contract_id?: string | null
          created_at?: string
          id?: string
          invoice_reference?: string | null
          notes?: string | null
          order_id?: string
          planned_invoice_date?: string | null
          position?: number
          production_id?: string | null
          production_title?: string | null
          representative_amount?: number | null
          representative_due_date?: string | null
          representative_name?: string | null
          snapshot?: NonNullable<Json>
          sprint_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "billing_order_items_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "billing_order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "billing_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "billing_order_items_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "billing_order_items_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions_roster_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "billing_order_items_sprint_id_fkey"
            columns: ["sprint_id"]
            isOneToOne: false
            referencedRelation: "production_billing_sprints"
            referencedColumns: ["id"]
          },
        ]
      }
      billing_orders: {
        Row: {
          cancelled_at: string | null
          created_at: string
          created_by: string
          email_idempotency_key: string | null
          email_result: Json | null
          id: string
          invoiced_at: string | null
          notes: string | null
          order_number: string
          recipient_emails: string[]
          sent_at: string | null
          sent_by: string | null
          status: Database["public"]["Enums"]["billing_order_status"]
          subject: string
          total_amount: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cancelled_at?: string | null
          created_at?: string
          created_by: string
          email_idempotency_key?: string | null
          email_result?: Json | null
          id?: string
          invoiced_at?: string | null
          notes?: string | null
          order_number: string
          recipient_emails?: string[]
          sent_at?: string | null
          sent_by?: string | null
          status?: Database["public"]["Enums"]["billing_order_status"]
          subject: string
          total_amount?: number
          updated_at?: string
        }
        Update: {
          cancelled_at?: string | null
          created_at?: string
          created_by?: string
          email_idempotency_key?: string | null
          email_result?: Json | null
          id?: string
          invoiced_at?: string | null
          notes?: string | null
          order_number?: string
          recipient_emails?: string[]
          sent_at?: string | null
          sent_by?: string | null
          status?: Database["public"]["Enums"]["billing_order_status"]
          subject?: string
          total_amount?: number
          updated_at?: string
        }
        Relationships: []
      }
      brand_asset_files: {
        Row: {
          asset_id: string
          created_at: string
          filename: string | null
          id: string
          notes: string | null
          position: number
          storage_path: string
        }
        ComputedFields: never
        Insert: {
          asset_id: string
          created_at?: string
          filename?: string | null
          id?: string
          notes?: string | null
          position?: number
          storage_path: string
        }
        Update: {
          asset_id?: string
          created_at?: string
          filename?: string | null
          id?: string
          notes?: string | null
          position?: number
          storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "brand_asset_files_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "brand_assets"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_assets: {
        Row: {
          category: string | null
          created_at: string
          external_url: string | null
          id: string
          kind: string | null
          notes: string | null
          position: number
          section: string
          storage_path: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          external_url?: string | null
          id?: string
          kind?: string | null
          notes?: string | null
          position?: number
          section?: string
          storage_path?: string | null
          title: string
        }
        Update: {
          category?: string | null
          created_at?: string
          external_url?: string | null
          id?: string
          kind?: string | null
          notes?: string | null
          position?: number
          section?: string
          storage_path?: string | null
          title?: string
        }
        Relationships: []
      }
      calendar_events: {
        Row: {
          assignee_person_id: string | null
          calendar_category: Database["public"]["Enums"]["calendar_category"]
          created_at: string
          end_date: string
          id: string
          kind: string
          note: string | null
          source_action_id: string | null
          source_composer_id: string | null
          source_contract_id: string | null
          source_kind: string | null
          source_opp_action_id: string | null
          source_opportunity_id: string | null
          source_phase_id: string | null
          source_production_id: string | null
          source_social_post_id: string | null
          source_sprint_id: string | null
          source_target_account_id: string | null
          start_date: string
          subject_id: string
          subject_type: Database["public"]["Enums"]["calendar_subject_type"]
          title: string | null
          updated_at: string
          visible_to_composer: boolean
        }
        ComputedFields: never
        Insert: {
          assignee_person_id?: string | null
          calendar_category?: Database["public"]["Enums"]["calendar_category"]
          created_at?: string
          end_date: string
          id?: string
          kind?: string
          note?: string | null
          source_action_id?: string | null
          source_composer_id?: string | null
          source_contract_id?: string | null
          source_kind?: string | null
          source_opp_action_id?: string | null
          source_opportunity_id?: string | null
          source_phase_id?: string | null
          source_production_id?: string | null
          source_social_post_id?: string | null
          source_sprint_id?: string | null
          source_target_account_id?: string | null
          start_date: string
          subject_id: string
          subject_type: Database["public"]["Enums"]["calendar_subject_type"]
          title?: string | null
          updated_at?: string
          visible_to_composer?: boolean
        }
        Update: {
          assignee_person_id?: string | null
          calendar_category?: Database["public"]["Enums"]["calendar_category"]
          created_at?: string
          end_date?: string
          id?: string
          kind?: string
          note?: string | null
          source_action_id?: string | null
          source_composer_id?: string | null
          source_contract_id?: string | null
          source_kind?: string | null
          source_opp_action_id?: string | null
          source_opportunity_id?: string | null
          source_phase_id?: string | null
          source_production_id?: string | null
          source_social_post_id?: string | null
          source_sprint_id?: string | null
          source_target_account_id?: string | null
          start_date?: string
          subject_id?: string
          subject_type?: Database["public"]["Enums"]["calendar_subject_type"]
          title?: string | null
          updated_at?: string
          visible_to_composer?: boolean
        }
        Relationships: []
      }
      campanas: {
        Row: {
          canales: string[]
          created_at: string
          estado: Database["public"]["Enums"]["campana_estado"]
          fecha_fin: string | null
          fecha_inicio: string | null
          id: string
          inversion_real: number | null
          nombre: string
          objetivo: string | null
          presupuesto: number | null
          representado_vinculado: string | null
          resultados_resumen: string | null
          tipo: Database["public"]["Enums"]["campana_tipo"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          canales?: string[]
          created_at?: string
          estado?: Database["public"]["Enums"]["campana_estado"]
          fecha_fin?: string | null
          fecha_inicio?: string | null
          id?: string
          inversion_real?: number | null
          nombre: string
          objetivo?: string | null
          presupuesto?: number | null
          representado_vinculado?: string | null
          resultados_resumen?: string | null
          tipo?: Database["public"]["Enums"]["campana_tipo"]
          updated_at?: string
        }
        Update: {
          canales?: string[]
          created_at?: string
          estado?: Database["public"]["Enums"]["campana_estado"]
          fecha_fin?: string | null
          fecha_inicio?: string | null
          id?: string
          inversion_real?: number | null
          nombre?: string
          objetivo?: string | null
          presupuesto?: number | null
          representado_vinculado?: string | null
          resultados_resumen?: string | null
          tipo?: Database["public"]["Enums"]["campana_tipo"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "campanas_representado_vinculado_fkey"
            columns: ["representado_vinculado"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
        ]
      }
      candidacies: {
        Row: {
          created_at: string
          email: string | null
          full_name: string
          id: string
          job_post_title: string | null
          links: NonNullable<Json>
          message: string | null
          notes: string | null
          phone: string | null
          promoted_composer_id: string | null
          received_at: string
          response_at: string | null
          response_status: string
          reviewer_id: string | null
          source: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          full_name: string
          id?: string
          job_post_title?: string | null
          links?: NonNullable<Json>
          message?: string | null
          notes?: string | null
          phone?: string | null
          promoted_composer_id?: string | null
          received_at?: string
          response_at?: string | null
          response_status?: string
          reviewer_id?: string | null
          source?: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          full_name?: string
          id?: string
          job_post_title?: string | null
          links?: NonNullable<Json>
          message?: string | null
          notes?: string | null
          phone?: string | null
          promoted_composer_id?: string | null
          received_at?: string
          response_at?: string | null
          response_status?: string
          reviewer_id?: string | null
          source?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "candidacies_promoted_composer_id_fkey"
            columns: ["promoted_composer_id"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidacies_reviewer_id_fkey"
            columns: ["reviewer_id"]
            isOneToOne: false
            referencedRelation: "ic_team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidacies_reviewer_id_fkey"
            columns: ["reviewer_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
        ]
      }
      candidacy_files: {
        Row: {
          candidacy_id: string
          created_at: string
          file_name: string
          id: string
          mime_type: string | null
          size_bytes: number | null
          storage_path: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          candidacy_id: string
          created_at?: string
          file_name: string
          id?: string
          mime_type?: string | null
          size_bytes?: number | null
          storage_path: string
          uploaded_by?: string | null
        }
        Update: {
          candidacy_id?: string
          created_at?: string
          file_name?: string
          id?: string
          mime_type?: string | null
          size_bytes?: number | null
          storage_path?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "candidacy_files_candidacy_id_fkey"
            columns: ["candidacy_id"]
            isOneToOne: false
            referencedRelation: "candidacies"
            referencedColumns: ["id"]
          },
        ]
      }
      candidate_presentation_visits: {
        Row: {
          id: string
          last_seen_at: string
          max_slide: number
          presentation_id: string
          seconds: number
          started_at: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          last_seen_at?: string
          max_slide?: number
          presentation_id: string
          seconds?: number
          started_at?: string
        }
        Update: {
          id?: string
          last_seen_at?: string
          max_slide?: number
          presentation_id?: string
          seconds?: number
          started_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "candidate_presentation_visits_presentation_id_fkey"
            columns: ["presentation_id"]
            isOneToOne: false
            referencedRelation: "candidate_presentations"
            referencedColumns: ["id"]
          },
        ]
      }
      candidate_presentations: {
        Row: {
          active: boolean
          created_at: string
          created_by: string | null
          email: string | null
          first_access_at: string | null
          id: string
          last_access_at: string | null
          max_slide: number
          name: string
          notes: string | null
          questionnaire_answers: NonNullable<Json>
          questionnaire_answers_at: NonNullable<Json>
          questionnaire_status: string
          questionnaire_submissions: NonNullable<Json>
          questionnaire_submitted_at: string | null
          roster_prospect_id: string | null
          token: string
          total_seconds: number
          updated_at: string
          visit_count: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          created_by?: string | null
          email?: string | null
          first_access_at?: string | null
          id?: string
          last_access_at?: string | null
          max_slide?: number
          name: string
          notes?: string | null
          questionnaire_answers?: NonNullable<Json>
          questionnaire_answers_at?: NonNullable<Json>
          questionnaire_status?: string
          questionnaire_submissions?: NonNullable<Json>
          questionnaire_submitted_at?: string | null
          roster_prospect_id?: string | null
          token?: string
          total_seconds?: number
          updated_at?: string
          visit_count?: number
        }
        Update: {
          active?: boolean
          created_at?: string
          created_by?: string | null
          email?: string | null
          first_access_at?: string | null
          id?: string
          last_access_at?: string | null
          max_slide?: number
          name?: string
          notes?: string | null
          questionnaire_answers?: NonNullable<Json>
          questionnaire_answers_at?: NonNullable<Json>
          questionnaire_status?: string
          questionnaire_submissions?: NonNullable<Json>
          questionnaire_submitted_at?: string | null
          roster_prospect_id?: string | null
          token?: string
          total_seconds?: number
          updated_at?: string
          visit_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "candidate_presentations_roster_prospect_id_fkey"
            columns: ["roster_prospect_id"]
            isOneToOne: false
            referencedRelation: "roster_prospects"
            referencedColumns: ["id"]
          },
        ]
      }
      career_plan_actions: {
        Row: {
          career_plan_id: string
          created_at: string
          descripcion: string
          fecha: string
          id: string
          resultado: string | null
          tipo: Database["public"]["Enums"]["career_action_type"]
          vinculo_id: string | null
          vinculo_tipo: Database["public"]["Enums"]["career_link_type"]
        }
        ComputedFields: never
        Insert: {
          career_plan_id: string
          created_at?: string
          descripcion: string
          fecha?: string
          id?: string
          resultado?: string | null
          tipo?: Database["public"]["Enums"]["career_action_type"]
          vinculo_id?: string | null
          vinculo_tipo?: Database["public"]["Enums"]["career_link_type"]
        }
        Update: {
          career_plan_id?: string
          created_at?: string
          descripcion?: string
          fecha?: string
          id?: string
          resultado?: string | null
          tipo?: Database["public"]["Enums"]["career_action_type"]
          vinculo_id?: string | null
          vinculo_tipo?: Database["public"]["Enums"]["career_link_type"]
        }
        Relationships: [
          {
            foreignKeyName: "career_plan_actions_career_plan_id_fkey"
            columns: ["career_plan_id"]
            isOneToOne: false
            referencedRelation: "career_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      career_plan_social: {
        Row: {
          año: number
          career_plan_id: string
          id: string
          red_social: Database["public"]["Enums"]["career_social_network"]
          seguidores_objetivo: number | null
          seguidores_real: number | null
          trimestre: number
        }
        ComputedFields: never
        Insert: {
          año: number
          career_plan_id: string
          id?: string
          red_social: Database["public"]["Enums"]["career_social_network"]
          seguidores_objetivo?: number | null
          seguidores_real?: number | null
          trimestre: number
        }
        Update: {
          año?: number
          career_plan_id?: string
          id?: string
          red_social?: Database["public"]["Enums"]["career_social_network"]
          seguidores_objetivo?: number | null
          seguidores_real?: number | null
          trimestre?: number
        }
        Relationships: [
          {
            foreignKeyName: "career_plan_social_career_plan_id_fkey"
            columns: ["career_plan_id"]
            isOneToOne: false
            referencedRelation: "career_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      career_plan_social_custom: {
        Row: {
          año: number
          career_plan_id: string
          id: string
          metrica_nombre: string
          nombre_red: string
          trimestre: number
          valor_objetivo: number | null
          valor_real: number | null
        }
        ComputedFields: never
        Insert: {
          año: number
          career_plan_id: string
          id?: string
          metrica_nombre?: string
          nombre_red: string
          trimestre: number
          valor_objetivo?: number | null
          valor_real?: number | null
        }
        Update: {
          año?: number
          career_plan_id?: string
          id?: string
          metrica_nombre?: string
          nombre_red?: string
          trimestre?: number
          valor_objetivo?: number | null
          valor_real?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "career_plan_social_custom_career_plan_id_fkey"
            columns: ["career_plan_id"]
            isOneToOne: false
            referencedRelation: "career_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      career_plan_targets: {
        Row: {
          año: number
          career_plan_id: string
          id: string
          metrica: Database["public"]["Enums"]["career_metric"]
          valor_objetivo: number | null
          valor_real: number | null
        }
        ComputedFields: never
        Insert: {
          año: number
          career_plan_id: string
          id?: string
          metrica: Database["public"]["Enums"]["career_metric"]
          valor_objetivo?: number | null
          valor_real?: number | null
        }
        Update: {
          año?: number
          career_plan_id?: string
          id?: string
          metrica?: Database["public"]["Enums"]["career_metric"]
          valor_objetivo?: number | null
          valor_real?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "career_plan_targets_career_plan_id_fkey"
            columns: ["career_plan_id"]
            isOneToOne: false
            referencedRelation: "career_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      career_plans: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          notas_generales: string | null
          objetivo_facturacion_3y: number | null
          objetivo_posicionamiento: string | null
          objetivo_presentacion_clientes: string | null
          representado_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          notas_generales?: string | null
          objetivo_facturacion_3y?: number | null
          objetivo_posicionamiento?: string | null
          objetivo_presentacion_clientes?: string | null
          representado_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          notas_generales?: string | null
          objetivo_facturacion_3y?: number | null
          objetivo_posicionamiento?: string | null
          objetivo_presentacion_clientes?: string | null
          representado_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "career_plans_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "ic_team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "career_plans_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "career_plans_representado_id_fkey"
            columns: ["representado_id"]
            isOneToOne: true
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
        ]
      }
      case_studies: {
        Row: {
          client: string | null
          composer_id: string | null
          cover_path: string | null
          created_at: string
          external_url: string | null
          id: string
          metrics: string | null
          outcome: string | null
          problem: string | null
          proposal: string | null
          tags: string[]
          title: string
          updated_at: string
          visibility: Database["public"]["Enums"]["case_study_visibility"]
          year: number | null
        }
        ComputedFields: never
        Insert: {
          client?: string | null
          composer_id?: string | null
          cover_path?: string | null
          created_at?: string
          external_url?: string | null
          id?: string
          metrics?: string | null
          outcome?: string | null
          problem?: string | null
          proposal?: string | null
          tags?: string[]
          title: string
          updated_at?: string
          visibility?: Database["public"]["Enums"]["case_study_visibility"]
          year?: number | null
        }
        Update: {
          client?: string | null
          composer_id?: string | null
          cover_path?: string | null
          created_at?: string
          external_url?: string | null
          id?: string
          metrics?: string | null
          outcome?: string | null
          problem?: string | null
          proposal?: string | null
          tags?: string[]
          title?: string
          updated_at?: string
          visibility?: Database["public"]["Enums"]["case_study_visibility"]
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "case_studies_composer_id_fkey"
            columns: ["composer_id"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_channels: {
        Row: {
          composer_id: string
          created_at: string
          id: string
          kind: Database["public"]["Enums"]["chat_channel_kind"]
          label: string
          position: number
          production_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          composer_id: string
          created_at?: string
          id?: string
          kind: Database["public"]["Enums"]["chat_channel_kind"]
          label: string
          position?: number
          production_id?: string | null
          updated_at?: string
        }
        Update: {
          composer_id?: string
          created_at?: string
          id?: string
          kind?: Database["public"]["Enums"]["chat_channel_kind"]
          label?: string
          position?: number
          production_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_channels_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chat_channels_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions_roster_view"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_message_reads: {
        Row: {
          composer_id: string
          last_read_at: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          composer_id: string
          last_read_at?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          composer_id?: string
          last_read_at?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_message_reads_composer_id_fkey"
            columns: ["composer_id"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_messages: {
        Row: {
          attachments: NonNullable<Json>
          author_name: string | null
          author_person_id: string | null
          author_role: string | null
          author_user_id: string
          body: string | null
          channel_id: string
          composer_id: string
          created_at: string
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attachments?: NonNullable<Json>
          author_name?: string | null
          author_person_id?: string | null
          author_role?: string | null
          author_user_id: string
          body?: string | null
          channel_id: string
          composer_id: string
          created_at?: string
          id?: string
          updated_at?: string
        }
        Update: {
          attachments?: NonNullable<Json>
          author_name?: string | null
          author_person_id?: string | null
          author_role?: string | null
          author_user_id?: string
          body?: string | null
          channel_id?: string
          composer_id?: string
          created_at?: string
          id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_author_person_id_fkey"
            columns: ["author_person_id"]
            isOneToOne: false
            referencedRelation: "ic_team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chat_messages_author_person_id_fkey"
            columns: ["author_person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chat_messages_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "chat_channels"
            referencedColumns: ["id"]
          },
        ]
      }
      company_contacts: {
        Row: {
          created_at: string
          email: string | null
          full_name: string
          id: string
          is_primary: boolean
          notes: string | null
          partner_id: string | null
          phone: string | null
          production_company_id: string | null
          role_title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          full_name: string
          id?: string
          is_primary?: boolean
          notes?: string | null
          partner_id?: string | null
          phone?: string | null
          production_company_id?: string | null
          role_title?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          full_name?: string
          id?: string
          is_primary?: boolean
          notes?: string | null
          partner_id?: string | null
          phone?: string | null
          production_company_id?: string | null
          role_title?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "company_contacts_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_contacts_production_company_id_fkey"
            columns: ["production_company_id"]
            isOneToOne: false
            referencedRelation: "production_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      composer_activity_log: {
        Row: {
          composer_id: string
          counterpart: string | null
          created_at: string
          created_by: string | null
          detail: string | null
          happened_on: string
          id: string
          kind: string
          opportunity_id: string | null
          pitch_id: string | null
          production_id: string | null
          title: string
          visible_to_artist: boolean
        }
        ComputedFields: never
        Insert: {
          composer_id: string
          counterpart?: string | null
          created_at?: string
          created_by?: string | null
          detail?: string | null
          happened_on?: string
          id?: string
          kind?: string
          opportunity_id?: string | null
          pitch_id?: string | null
          production_id?: string | null
          title: string
          visible_to_artist?: boolean
        }
        Update: {
          composer_id?: string
          counterpart?: string | null
          created_at?: string
          created_by?: string | null
          detail?: string | null
          happened_on?: string
          id?: string
          kind?: string
          opportunity_id?: string | null
          pitch_id?: string | null
          production_id?: string | null
          title?: string
          visible_to_artist?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "composer_activity_log_composer_id_fkey"
            columns: ["composer_id"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "composer_activity_log_opportunity_id_fkey"
            columns: ["opportunity_id"]
            isOneToOne: false
            referencedRelation: "opportunities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "composer_activity_log_pitch_id_fkey"
            columns: ["pitch_id"]
            isOneToOne: false
            referencedRelation: "oportunidades_pitches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "composer_activity_log_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "composer_activity_log_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions_roster_view"
            referencedColumns: ["id"]
          },
        ]
      }
      composer_availability: {
        Row: {
          composer_id: string
          created_at: string
          end_date: string
          id: string
          kind: Database["public"]["Enums"]["availability_kind"]
          note: string | null
          start_date: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          composer_id: string
          created_at?: string
          end_date: string
          id?: string
          kind?: Database["public"]["Enums"]["availability_kind"]
          note?: string | null
          start_date: string
          updated_at?: string
        }
        Update: {
          composer_id?: string
          created_at?: string
          end_date?: string
          id?: string
          kind?: Database["public"]["Enums"]["availability_kind"]
          note?: string | null
          start_date?: string
          updated_at?: string
        }
        Relationships: []
      }
      composer_awards: {
        Row: {
          composer_id: string
          created_at: string
          id: string
          note: string | null
          position: number
          title: string
          year: number | null
        }
        ComputedFields: never
        Insert: {
          composer_id: string
          created_at?: string
          id?: string
          note?: string | null
          position?: number
          title: string
          year?: number | null
        }
        Update: {
          composer_id?: string
          created_at?: string
          id?: string
          note?: string | null
          position?: number
          title?: string
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "composer_awards_composer_id_fkey"
            columns: ["composer_id"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
        ]
      }
      composer_demo_styles: {
        Row: {
          composer_id: string
          created_at: string
          demo_id: string
          id: string
          style_id: string
        }
        ComputedFields: never
        Insert: {
          composer_id: string
          created_at?: string
          demo_id: string
          id?: string
          style_id: string
        }
        Update: {
          composer_id?: string
          created_at?: string
          demo_id?: string
          id?: string
          style_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "composer_demo_styles_composer_id_fkey"
            columns: ["composer_id"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "composer_demo_styles_demo_id_fkey"
            columns: ["demo_id"]
            isOneToOne: false
            referencedRelation: "composer_demos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "composer_demo_styles_style_id_fkey"
            columns: ["style_id"]
            isOneToOne: false
            referencedRelation: "music_styles"
            referencedColumns: ["id"]
          },
        ]
      }
      composer_demos: {
        Row: {
          category: string | null
          composer_id: string
          created_at: string
          description: string | null
          duration_seconds: number | null
          id: string
          position: number
          style_tags: string[]
          title: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          composer_id: string
          created_at?: string
          description?: string | null
          duration_seconds?: number | null
          id?: string
          position?: number
          style_tags?: string[]
          title: string
          url?: string | null
        }
        Update: {
          category?: string | null
          composer_id?: string
          created_at?: string
          description?: string | null
          duration_seconds?: number | null
          id?: string
          position?: number
          style_tags?: string[]
          title?: string
          url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "composer_demos_composer_id_fkey"
            columns: ["composer_id"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
        ]
      }
      composer_documents: {
        Row: {
          composer_id: string
          created_at: string
          id: string
          kind: string | null
          notes: string | null
          position: number
          storage_path: string | null
          title: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          composer_id: string
          created_at?: string
          id?: string
          kind?: string | null
          notes?: string | null
          position?: number
          storage_path?: string | null
          title: string
          url?: string | null
        }
        Update: {
          composer_id?: string
          created_at?: string
          id?: string
          kind?: string | null
          notes?: string | null
          position?: number
          storage_path?: string | null
          title?: string
          url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "composer_documents_composer_id_fkey"
            columns: ["composer_id"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
        ]
      }
      composer_filmography: {
        Row: {
          composer_id: string
          country: string | null
          created_at: string
          director: string | null
          director_id: string | null
          format: Database["public"]["Enums"]["film_format"]
          id: string
          music_supervisor_person_id: string | null
          platform: string | null
          platform_id: string | null
          position: number
          production_company: string | null
          production_company_id: string | null
          production_id: string | null
          spanish_film_id: string | null
          title: string
          url: string | null
          year: number | null
        }
        ComputedFields: never
        Insert: {
          composer_id: string
          country?: string | null
          created_at?: string
          director?: string | null
          director_id?: string | null
          format?: Database["public"]["Enums"]["film_format"]
          id?: string
          music_supervisor_person_id?: string | null
          platform?: string | null
          platform_id?: string | null
          position?: number
          production_company?: string | null
          production_company_id?: string | null
          production_id?: string | null
          spanish_film_id?: string | null
          title: string
          url?: string | null
          year?: number | null
        }
        Update: {
          composer_id?: string
          country?: string | null
          created_at?: string
          director?: string | null
          director_id?: string | null
          format?: Database["public"]["Enums"]["film_format"]
          id?: string
          music_supervisor_person_id?: string | null
          platform?: string | null
          platform_id?: string | null
          position?: number
          production_company?: string | null
          production_company_id?: string | null
          production_id?: string | null
          spanish_film_id?: string | null
          title?: string
          url?: string | null
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "composer_filmography_composer_id_fkey"
            columns: ["composer_id"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "composer_filmography_director_id_fkey"
            columns: ["director_id"]
            isOneToOne: false
            referencedRelation: "directors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "composer_filmography_music_supervisor_person_id_fkey"
            columns: ["music_supervisor_person_id"]
            isOneToOne: false
            referencedRelation: "ic_team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "composer_filmography_music_supervisor_person_id_fkey"
            columns: ["music_supervisor_person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "composer_filmography_platform_id_fkey"
            columns: ["platform_id"]
            isOneToOne: false
            referencedRelation: "platforms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "composer_filmography_production_company_id_fkey"
            columns: ["production_company_id"]
            isOneToOne: false
            referencedRelation: "production_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "composer_filmography_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "composer_filmography_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions_roster_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "composer_filmography_spanish_film_id_fkey"
            columns: ["spanish_film_id"]
            isOneToOne: false
            referencedRelation: "spanish_films"
            referencedColumns: ["id"]
          },
        ]
      }
      composer_genres: {
        Row: {
          composer_id: string
          genre_id: string
        }
        ComputedFields: never
        Insert: {
          composer_id: string
          genre_id: string
        }
        Update: {
          composer_id?: string
          genre_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "composer_genres_composer_id_fkey"
            columns: ["composer_id"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "composer_genres_genre_id_fkey"
            columns: ["genre_id"]
            isOneToOne: false
            referencedRelation: "av_genres"
            referencedColumns: ["id"]
          },
        ]
      }
      composer_languages: {
        Row: {
          composer_id: string
          language_code: string
        }
        ComputedFields: never
        Insert: {
          composer_id: string
          language_code: string
        }
        Update: {
          composer_id?: string
          language_code?: string
        }
        Relationships: [
          {
            foreignKeyName: "composer_languages_composer_id_fkey"
            columns: ["composer_id"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "composer_languages_language_code_fkey"
            columns: ["language_code"]
            isOneToOne: false
            referencedRelation: "languages"
            referencedColumns: ["code"]
          },
        ]
      }
      composer_photos: {
        Row: {
          composer_id: string
          copyright: string | null
          created_at: string
          id: string
          position: number
          storage_path: string
          year: number | null
        }
        ComputedFields: never
        Insert: {
          composer_id: string
          copyright?: string | null
          created_at?: string
          id?: string
          position?: number
          storage_path: string
          year?: number | null
        }
        Update: {
          composer_id?: string
          copyright?: string | null
          created_at?: string
          id?: string
          position?: number
          storage_path?: string
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "composer_photos_composer_id_fkey"
            columns: ["composer_id"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
        ]
      }
      composer_projects: {
        Row: {
          agency_commission: number | null
          composer_id: string
          composer_profit: number | null
          created_at: string
          director: string | null
          id: string
          music_type: string | null
          net_margin: number | null
          notes: string | null
          platform: string | null
          position: number
          price_charged: number | null
          production: string
          production_company: string | null
          production_cost: number | null
          production_type: string | null
          updated_at: string
          year: number | null
        }
        ComputedFields: never
        Insert: {
          agency_commission?: number | null
          composer_id: string
          composer_profit?: number | null
          created_at?: string
          director?: string | null
          id?: string
          music_type?: string | null
          net_margin?: number | null
          notes?: string | null
          platform?: string | null
          position?: number
          price_charged?: number | null
          production: string
          production_company?: string | null
          production_cost?: number | null
          production_type?: string | null
          updated_at?: string
          year?: number | null
        }
        Update: {
          agency_commission?: number | null
          composer_id?: string
          composer_profit?: number | null
          created_at?: string
          director?: string | null
          id?: string
          music_type?: string | null
          net_margin?: number | null
          notes?: string | null
          platform?: string | null
          position?: number
          price_charged?: number | null
          production?: string
          production_company?: string | null
          production_cost?: number | null
          production_type?: string | null
          updated_at?: string
          year?: number | null
        }
        Relationships: []
      }
      composer_styles: {
        Row: {
          composer_id: string
          style_id: string
        }
        ComputedFields: never
        Insert: {
          composer_id: string
          style_id: string
        }
        Update: {
          composer_id?: string
          style_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "composer_styles_composer_id_fkey"
            columns: ["composer_id"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "composer_styles_style_id_fkey"
            columns: ["style_id"]
            isOneToOne: false
            referencedRelation: "music_styles"
            referencedColumns: ["id"]
          },
        ]
      }
      composer_team_assignments: {
        Row: {
          composer_id: string
          created_at: string
          ic_function: Database["public"]["Enums"]["ic_team_function"] | null
          id: string
          kpi_review: string | null
          kpi_review_date: string | null
          objectives: string | null
          person_id: string
          position: number
          role_other: string | null
          start_date: string | null
          team_role: Database["public"]["Enums"]["composer_team_role"] | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          composer_id: string
          created_at?: string
          ic_function?: Database["public"]["Enums"]["ic_team_function"] | null
          id?: string
          kpi_review?: string | null
          kpi_review_date?: string | null
          objectives?: string | null
          person_id: string
          position?: number
          role_other?: string | null
          start_date?: string | null
          team_role?: Database["public"]["Enums"]["composer_team_role"] | null
          updated_at?: string
        }
        Update: {
          composer_id?: string
          created_at?: string
          ic_function?: Database["public"]["Enums"]["ic_team_function"] | null
          id?: string
          kpi_review?: string | null
          kpi_review_date?: string | null
          objectives?: string | null
          person_id?: string
          position?: number
          role_other?: string | null
          start_date?: string | null
          team_role?: Database["public"]["Enums"]["composer_team_role"] | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "composer_team_assignments_composer_id_fkey"
            columns: ["composer_id"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "composer_team_assignments_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "ic_team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "composer_team_assignments_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
        ]
      }
      composer_videos: {
        Row: {
          composer_id: string
          copyright: string | null
          created_at: string
          duration_seconds: number | null
          external_url: string | null
          id: string
          position: number
          poster_path: string | null
          storage_path: string | null
          title: string | null
          year: number | null
        }
        ComputedFields: never
        Insert: {
          composer_id: string
          copyright?: string | null
          created_at?: string
          duration_seconds?: number | null
          external_url?: string | null
          id?: string
          position?: number
          poster_path?: string | null
          storage_path?: string | null
          title?: string | null
          year?: number | null
        }
        Update: {
          composer_id?: string
          copyright?: string | null
          created_at?: string
          duration_seconds?: number | null
          external_url?: string | null
          id?: string
          position?: number
          poster_path?: string | null
          storage_path?: string | null
          title?: string | null
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "composer_videos_composer_id_fkey"
            columns: ["composer_id"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
        ]
      }
      composers: {
        Row: {
          address: string | null
          agent_person_id: string | null
          artistic_name: string | null
          availability: Database["public"]["Enums"]["availability_status"]
          bio_long: string | null
          bio_short: string | null
          birth_year: number | null
          career_notes: string | null
          city: string | null
          ciudad_origen: string | null
          company_profile: NonNullable<Json>
          country: string | null
          created_at: string
          current_location: string | null
          default_commission_basis: string | null
          default_commission_pct: number | null
          email: string | null
          email_secondary: string | null
          fee_max: number | null
          fee_min: number | null
          fee_notes: string | null
          fee_range_id: string | null
          full_name: string
          genero: Database["public"]["Enums"]["genero_persona"] | null
          id: string
          internal_notes: string | null
          legal_name: string | null
          next_available_on: string | null
          nif: string | null
          owner_email: string | null
          owner_user_id: string | null
          pais_origen: string | null
          phone: string | null
          photo_path: string | null
          portal_url: string | null
          postal_code: string | null
          prospect_next_action_date: string | null
          prospect_target_date: string | null
          province: string | null
          reel_url: string | null
          renewal_date: string | null
          representation_start_date: string | null
          representation_status: Database["public"]["Enums"]["representation_status"]
          role_subtype: string | null
          roster_role: Database["public"]["Enums"]["roster_role"]
          search_tsv: unknown
          slug: string
          social_links: NonNullable<Json>
          specialist_detail: string | null
          specialist_subtype: string | null
          specialist_tags: string[]
          tags: string[]
          team_email: string | null
          team_name: string | null
          tier: Database["public"]["Enums"]["representation_tier"] | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          agent_person_id?: string | null
          artistic_name?: string | null
          availability?: Database["public"]["Enums"]["availability_status"]
          bio_long?: string | null
          bio_short?: string | null
          birth_year?: number | null
          career_notes?: string | null
          city?: string | null
          ciudad_origen?: string | null
          company_profile?: NonNullable<Json>
          country?: string | null
          created_at?: string
          current_location?: string | null
          default_commission_basis?: string | null
          default_commission_pct?: number | null
          email?: string | null
          email_secondary?: string | null
          fee_max?: number | null
          fee_min?: number | null
          fee_notes?: string | null
          fee_range_id?: string | null
          full_name: string
          genero?: Database["public"]["Enums"]["genero_persona"] | null
          id?: string
          internal_notes?: string | null
          legal_name?: string | null
          next_available_on?: string | null
          nif?: string | null
          owner_email?: string | null
          owner_user_id?: string | null
          pais_origen?: string | null
          phone?: string | null
          photo_path?: string | null
          portal_url?: string | null
          postal_code?: string | null
          prospect_next_action_date?: string | null
          prospect_target_date?: string | null
          province?: string | null
          reel_url?: string | null
          renewal_date?: string | null
          representation_start_date?: string | null
          representation_status?: Database["public"]["Enums"]["representation_status"]
          role_subtype?: string | null
          roster_role?: Database["public"]["Enums"]["roster_role"]
          search_tsv?: unknown
          slug: string
          social_links?: NonNullable<Json>
          specialist_detail?: string | null
          specialist_subtype?: string | null
          specialist_tags?: string[]
          tags?: string[]
          team_email?: string | null
          team_name?: string | null
          tier?: Database["public"]["Enums"]["representation_tier"] | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          agent_person_id?: string | null
          artistic_name?: string | null
          availability?: Database["public"]["Enums"]["availability_status"]
          bio_long?: string | null
          bio_short?: string | null
          birth_year?: number | null
          career_notes?: string | null
          city?: string | null
          ciudad_origen?: string | null
          company_profile?: NonNullable<Json>
          country?: string | null
          created_at?: string
          current_location?: string | null
          default_commission_basis?: string | null
          default_commission_pct?: number | null
          email?: string | null
          email_secondary?: string | null
          fee_max?: number | null
          fee_min?: number | null
          fee_notes?: string | null
          fee_range_id?: string | null
          full_name?: string
          genero?: Database["public"]["Enums"]["genero_persona"] | null
          id?: string
          internal_notes?: string | null
          legal_name?: string | null
          next_available_on?: string | null
          nif?: string | null
          owner_email?: string | null
          owner_user_id?: string | null
          pais_origen?: string | null
          phone?: string | null
          photo_path?: string | null
          portal_url?: string | null
          postal_code?: string | null
          prospect_next_action_date?: string | null
          prospect_target_date?: string | null
          province?: string | null
          reel_url?: string | null
          renewal_date?: string | null
          representation_start_date?: string | null
          representation_status?: Database["public"]["Enums"]["representation_status"]
          role_subtype?: string | null
          roster_role?: Database["public"]["Enums"]["roster_role"]
          search_tsv?: unknown
          slug?: string
          social_links?: NonNullable<Json>
          specialist_detail?: string | null
          specialist_subtype?: string | null
          specialist_tags?: string[]
          tags?: string[]
          team_email?: string | null
          team_name?: string | null
          tier?: Database["public"]["Enums"]["representation_tier"] | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "composers_agent_person_id_fkey"
            columns: ["agent_person_id"]
            isOneToOne: false
            referencedRelation: "ic_team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "composers_agent_person_id_fkey"
            columns: ["agent_person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "composers_fee_range_id_fkey"
            columns: ["fee_range_id"]
            isOneToOne: false
            referencedRelation: "fee_ranges"
            referencedColumns: ["id"]
          },
        ]
      }
      comunicacion_identidad: {
        Row: {
          bio_castellano: string | null
          bio_catalan: string | null
          bio_ingles: string | null
          guia_uso: string | null
          id: string
          paleta: NonNullable<Json>
          redes: NonNullable<Json>
          tipografias: string | null
          tono: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bio_castellano?: string | null
          bio_catalan?: string | null
          bio_ingles?: string | null
          guia_uso?: string | null
          id?: string
          paleta?: NonNullable<Json>
          redes?: NonNullable<Json>
          tipografias?: string | null
          tono?: string | null
          updated_at?: string
        }
        Update: {
          bio_castellano?: string | null
          bio_catalan?: string | null
          bio_ingles?: string | null
          guia_uso?: string | null
          id?: string
          paleta?: NonNullable<Json>
          redes?: NonNullable<Json>
          tipografias?: string | null
          tono?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      contract_counterparties: {
        Row: {
          contract_id: string
          created_at: string
          id: string
          name: string | null
          partner_company_id: string | null
          person_id: string | null
          position: number
          role: string | null
        }
        ComputedFields: never
        Insert: {
          contract_id: string
          created_at?: string
          id?: string
          name?: string | null
          partner_company_id?: string | null
          person_id?: string | null
          position?: number
          role?: string | null
        }
        Update: {
          contract_id?: string
          created_at?: string
          id?: string
          name?: string | null
          partner_company_id?: string | null
          person_id?: string | null
          position?: number
          role?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contract_counterparties_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contract_counterparties_partner_company_id_fkey"
            columns: ["partner_company_id"]
            isOneToOne: false
            referencedRelation: "production_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contract_counterparties_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "ic_team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contract_counterparties_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
        ]
      }
      contracts: {
        Row: {
          composer_id: string | null
          contract_type: string | null
          counterparty: string | null
          created_at: string
          deal_memo_id: string | null
          direction: Database["public"]["Enums"]["contract_direction_v2"] | null
          end_date: string | null
          id: string
          language: Database["public"]["Enums"]["contract_language"]
          notes: string | null
          notice_date: string | null
          partner_company_id: string | null
          production_id: string | null
          sign_status: Database["public"]["Enums"]["contract_sign_status"]
          signed_date: string | null
          signer_composer_id: string | null
          signer_name: string | null
          signer_person_id: string | null
          storage_path: string | null
          title: string
          updated_at: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          composer_id?: string | null
          contract_type?: string | null
          counterparty?: string | null
          created_at?: string
          deal_memo_id?: string | null
          direction?:
            | Database["public"]["Enums"]["contract_direction_v2"]
            | null
          end_date?: string | null
          id?: string
          language?: Database["public"]["Enums"]["contract_language"]
          notes?: string | null
          notice_date?: string | null
          partner_company_id?: string | null
          production_id?: string | null
          sign_status?: Database["public"]["Enums"]["contract_sign_status"]
          signed_date?: string | null
          signer_composer_id?: string | null
          signer_name?: string | null
          signer_person_id?: string | null
          storage_path?: string | null
          title: string
          updated_at?: string
          url?: string | null
        }
        Update: {
          composer_id?: string | null
          contract_type?: string | null
          counterparty?: string | null
          created_at?: string
          deal_memo_id?: string | null
          direction?:
            | Database["public"]["Enums"]["contract_direction_v2"]
            | null
          end_date?: string | null
          id?: string
          language?: Database["public"]["Enums"]["contract_language"]
          notes?: string | null
          notice_date?: string | null
          partner_company_id?: string | null
          production_id?: string | null
          sign_status?: Database["public"]["Enums"]["contract_sign_status"]
          signed_date?: string | null
          signer_composer_id?: string | null
          signer_name?: string | null
          signer_person_id?: string | null
          storage_path?: string | null
          title?: string
          updated_at?: string
          url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contracts_deal_memo_id_fkey"
            columns: ["deal_memo_id"]
            isOneToOne: false
            referencedRelation: "deal_memos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions_roster_view"
            referencedColumns: ["id"]
          },
        ]
      }
      deal_memo_eventos: {
        Row: {
          actor_email: string | null
          created_at: string
          deal_memo_id: string
          id: string
          payload: Json | null
          tipo_evento: Database["public"]["Enums"]["dm_evento_tipo"]
        }
        ComputedFields: never
        Insert: {
          actor_email?: string | null
          created_at?: string
          deal_memo_id: string
          id?: string
          payload?: Json | null
          tipo_evento: Database["public"]["Enums"]["dm_evento_tipo"]
        }
        Update: {
          actor_email?: string | null
          created_at?: string
          deal_memo_id?: string
          id?: string
          payload?: Json | null
          tipo_evento?: Database["public"]["Enums"]["dm_evento_tipo"]
        }
        Relationships: [
          {
            foreignKeyName: "deal_memo_eventos_deal_memo_id_fkey"
            columns: ["deal_memo_id"]
            isOneToOne: false
            referencedRelation: "deal_memos"
            referencedColumns: ["id"]
          },
        ]
      }
      deal_memo_versiones: {
        Row: {
          comentarios_revision: string | null
          created_at: string
          deal_memo_id: string
          email_asunto: string
          email_cuerpo: string
          generada_por: Database["public"]["Enums"]["dm_version_origen"]
          id: string
          numero_version: number
          word_file_url: string | null
        }
        ComputedFields: never
        Insert: {
          comentarios_revision?: string | null
          created_at?: string
          deal_memo_id: string
          email_asunto: string
          email_cuerpo: string
          generada_por: Database["public"]["Enums"]["dm_version_origen"]
          id?: string
          numero_version: number
          word_file_url?: string | null
        }
        Update: {
          comentarios_revision?: string | null
          created_at?: string
          deal_memo_id?: string
          email_asunto?: string
          email_cuerpo?: string
          generada_por?: Database["public"]["Enums"]["dm_version_origen"]
          id?: string
          numero_version?: number
          word_file_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "deal_memo_versiones_deal_memo_id_fkey"
            columns: ["deal_memo_id"]
            isOneToOne: false
            referencedRelation: "deal_memos"
            referencedColumns: ["id"]
          },
        ]
      }
      deal_memos: {
        Row: {
          cliente_id: string | null
          cliente_kind: string | null
          contraparte_id: string | null
          contraparte_kind: string | null
          created_at: string
          descripcion_uso: string | null
          destinatario_final_email: string
          estado: Database["public"]["Enums"]["deal_memo_estado"]
          fecha_envio: string | null
          fecha_limite_respuesta: string | null
          google_calendar_event_id: string | null
          google_calendar_reminder_event_id: string | null
          id: string
          importe_propuesto: number | null
          moneda: string
          notas_internas: string | null
          obra: string
          opportunity_id: string | null
          plantilla_id: string | null
          plazo_respuesta_dias: number
          production_id: string | null
          referencia: string
          updated_at: string
          validador_final_id: string | null
          validador_interno_id: string | null
        }
        ComputedFields: never
        Insert: {
          cliente_id?: string | null
          cliente_kind?: string | null
          contraparte_id?: string | null
          contraparte_kind?: string | null
          created_at?: string
          descripcion_uso?: string | null
          destinatario_final_email: string
          estado?: Database["public"]["Enums"]["deal_memo_estado"]
          fecha_envio?: string | null
          fecha_limite_respuesta?: string | null
          google_calendar_event_id?: string | null
          google_calendar_reminder_event_id?: string | null
          id?: string
          importe_propuesto?: number | null
          moneda?: string
          notas_internas?: string | null
          obra: string
          opportunity_id?: string | null
          plantilla_id?: string | null
          plazo_respuesta_dias?: number
          production_id?: string | null
          referencia: string
          updated_at?: string
          validador_final_id?: string | null
          validador_interno_id?: string | null
        }
        Update: {
          cliente_id?: string | null
          cliente_kind?: string | null
          contraparte_id?: string | null
          contraparte_kind?: string | null
          created_at?: string
          descripcion_uso?: string | null
          destinatario_final_email?: string
          estado?: Database["public"]["Enums"]["deal_memo_estado"]
          fecha_envio?: string | null
          fecha_limite_respuesta?: string | null
          google_calendar_event_id?: string | null
          google_calendar_reminder_event_id?: string | null
          id?: string
          importe_propuesto?: number | null
          moneda?: string
          notas_internas?: string | null
          obra?: string
          opportunity_id?: string | null
          plantilla_id?: string | null
          plazo_respuesta_dias?: number
          production_id?: string | null
          referencia?: string
          updated_at?: string
          validador_final_id?: string | null
          validador_interno_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "deal_memos_opportunity_id_fkey"
            columns: ["opportunity_id"]
            isOneToOne: false
            referencedRelation: "opportunities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deal_memos_plantilla_id_fkey"
            columns: ["plantilla_id"]
            isOneToOne: false
            referencedRelation: "dm_plantillas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deal_memos_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deal_memos_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions_roster_view"
            referencedColumns: ["id"]
          },
        ]
      }
      default_platforms: {
        Row: {
          created_at: string
          id: string
          nombre: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          nombre: string
        }
        Update: {
          created_at?: string
          id?: string
          nombre?: string
        }
        Relationships: []
      }
      directors: {
        Row: {
          agent: string | null
          country: string | null
          created_at: string
          email: string | null
          full_name: string
          id: string
          imdb_url: string | null
          notes: string | null
          phone: string | null
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          agent?: string | null
          country?: string | null
          created_at?: string
          email?: string | null
          full_name: string
          id?: string
          imdb_url?: string | null
          notes?: string | null
          phone?: string | null
          updated_at?: string
          website?: string | null
        }
        Update: {
          agent?: string | null
          country?: string | null
          created_at?: string
          email?: string | null
          full_name?: string
          id?: string
          imdb_url?: string | null
          notes?: string | null
          phone?: string | null
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
      dm_plantillas: {
        Row: {
          activa: boolean
          created_at: string
          descripcion: string | null
          email_asunto_template: string
          email_cuerpo_template: string
          email_firma: string
          id: string
          instrucciones_para_agente: string
          nombre: string
          updated_at: string
          word_template_url: string | null
        }
        ComputedFields: never
        Insert: {
          activa?: boolean
          created_at?: string
          descripcion?: string | null
          email_asunto_template: string
          email_cuerpo_template: string
          email_firma: string
          id?: string
          instrucciones_para_agente: string
          nombre: string
          updated_at?: string
          word_template_url?: string | null
        }
        Update: {
          activa?: boolean
          created_at?: string
          descripcion?: string | null
          email_asunto_template?: string
          email_cuerpo_template?: string
          email_firma?: string
          id?: string
          instrucciones_para_agente?: string
          nombre?: string
          updated_at?: string
          word_template_url?: string | null
        }
        Relationships: []
      }
      documents: {
        Row: {
          created_at: string
          id: string
          kind: string | null
          notes: string | null
          position: number
          storage_path: string | null
          subject_id: string
          subject_type: Database["public"]["Enums"]["calendar_subject_type"]
          title: string
          updated_at: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          kind?: string | null
          notes?: string | null
          position?: number
          storage_path?: string | null
          subject_id: string
          subject_type: Database["public"]["Enums"]["calendar_subject_type"]
          title: string
          updated_at?: string
          url?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          kind?: string | null
          notes?: string | null
          position?: number
          storage_path?: string | null
          subject_id?: string
          subject_type?: Database["public"]["Enums"]["calendar_subject_type"]
          title?: string
          updated_at?: string
          url?: string | null
        }
        Relationships: []
      }
      empresa_objetivos: {
        Row: {
          anio: number
          created_at: string
          id: string
          metrica: string
          nota: string | null
          updated_at: string
          valor_objetivo: number
        }
        ComputedFields: never
        Insert: {
          anio: number
          created_at?: string
          id?: string
          metrica: string
          nota?: string | null
          updated_at?: string
          valor_objetivo?: number
        }
        Update: {
          anio?: number
          created_at?: string
          id?: string
          metrica?: string
          nota?: string | null
          updated_at?: string
          valor_objetivo?: number
        }
        Relationships: []
      }
      fee_ranges: {
        Row: {
          code: string
          id: string
          label: string
          position: number
        }
        ComputedFields: never
        Insert: {
          code: string
          id?: string
          label: string
          position?: number
        }
        Update: {
          code?: string
          id?: string
          label?: string
          position?: number
        }
        Relationships: []
      }
      ic_budget_lines: {
        Row: {
          amount: number
          category: Database["public"]["Enums"]["ic_budget_category"]
          created_at: string
          id: string
          month: number
          notes: string | null
          source_grant_id: string | null
          source_grant_line_id: string | null
          updated_at: string
          year: number
        }
        ComputedFields: never
        Insert: {
          amount?: number
          category: Database["public"]["Enums"]["ic_budget_category"]
          created_at?: string
          id?: string
          month: number
          notes?: string | null
          source_grant_id?: string | null
          source_grant_line_id?: string | null
          updated_at?: string
          year: number
        }
        Update: {
          amount?: number
          category?: Database["public"]["Enums"]["ic_budget_category"]
          created_at?: string
          id?: string
          month?: number
          notes?: string | null
          source_grant_id?: string | null
          source_grant_line_id?: string | null
          updated_at?: string
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "ic_budget_lines_source_grant_id_fkey"
            columns: ["source_grant_id"]
            isOneToOne: false
            referencedRelation: "oportunidades_subvenciones"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ic_budget_lines_source_grant_line_id_fkey"
            columns: ["source_grant_line_id"]
            isOneToOne: true
            referencedRelation: "subvencion_partidas"
            referencedColumns: ["id"]
          },
        ]
      }
      ic_expenses: {
        Row: {
          amount: number
          category: Database["public"]["Enums"]["ic_budget_category"]
          concept: string
          created_at: string
          expense_date: string
          id: string
          notes: string | null
          paid_date: string | null
          provider_id: string | null
          updated_at: string
          vat_pct: number | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          category?: Database["public"]["Enums"]["ic_budget_category"]
          concept: string
          created_at?: string
          expense_date: string
          id?: string
          notes?: string | null
          paid_date?: string | null
          provider_id?: string | null
          updated_at?: string
          vat_pct?: number | null
        }
        Update: {
          amount?: number
          category?: Database["public"]["Enums"]["ic_budget_category"]
          concept?: string
          created_at?: string
          expense_date?: string
          id?: string
          notes?: string | null
          paid_date?: string | null
          provider_id?: string | null
          updated_at?: string
          vat_pct?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "ic_expenses_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      international_prospects: {
        Row: {
          created_at: string
          estado_propuesta: Database["public"]["Enums"]["intl_propuesta_estado"]
          fecha_primer_contacto: string
          id: string
          nombre_empresa: string
          notas: string | null
          pais: string | null
          reuniones_mantenidas: number
          tipo: Database["public"]["Enums"]["intl_prospect_tipo"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          estado_propuesta?: Database["public"]["Enums"]["intl_propuesta_estado"]
          fecha_primer_contacto?: string
          id?: string
          nombre_empresa: string
          notas?: string | null
          pais?: string | null
          reuniones_mantenidas?: number
          tipo?: Database["public"]["Enums"]["intl_prospect_tipo"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          estado_propuesta?: Database["public"]["Enums"]["intl_propuesta_estado"]
          fecha_primer_contacto?: string
          id?: string
          nombre_empresa?: string
          notas?: string | null
          pais?: string | null
          reuniones_mantenidas?: number
          tipo?: Database["public"]["Enums"]["intl_prospect_tipo"]
          updated_at?: string
        }
        Relationships: []
      }
      languages: {
        Row: {
          code: string
          label_ca: string | null
          label_en: string | null
          label_es: string
        }
        ComputedFields: never
        Insert: {
          code: string
          label_ca?: string | null
          label_en?: string | null
          label_es: string
        }
        Update: {
          code?: string
          label_ca?: string | null
          label_en?: string | null
          label_es?: string
        }
        Relationships: []
      }
      marketing_campaigns: {
        Row: {
          alcance: number
          canal: Database["public"]["Enums"]["marketing_campaign_canal"]
          conversiones: number
          created_at: string
          engagement: number
          fecha_fin: string | null
          fecha_inicio: string | null
          gasto_real: number
          id: string
          impresiones: number
          leads_generados: number
          nombre: string
          notas: string | null
          presupuesto_asignado: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          alcance?: number
          canal?: Database["public"]["Enums"]["marketing_campaign_canal"]
          conversiones?: number
          created_at?: string
          engagement?: number
          fecha_fin?: string | null
          fecha_inicio?: string | null
          gasto_real?: number
          id?: string
          impresiones?: number
          leads_generados?: number
          nombre: string
          notas?: string | null
          presupuesto_asignado?: number
          updated_at?: string
        }
        Update: {
          alcance?: number
          canal?: Database["public"]["Enums"]["marketing_campaign_canal"]
          conversiones?: number
          created_at?: string
          engagement?: number
          fecha_fin?: string | null
          fecha_inicio?: string | null
          gasto_real?: number
          id?: string
          impresiones?: number
          leads_generados?: number
          nombre?: string
          notas?: string | null
          presupuesto_asignado?: number
          updated_at?: string
        }
        Relationships: []
      }
      marketing_deck_files: {
        Row: {
          created_at: string
          deck_id: string
          file_name: string | null
          id: string
          mime_type: string | null
          page_count: number | null
          preview_manifest: NonNullable<Json>
          size_bytes: number | null
          storage_path: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deck_id: string
          file_name?: string | null
          id?: string
          mime_type?: string | null
          page_count?: number | null
          preview_manifest?: NonNullable<Json>
          size_bytes?: number | null
          storage_path: string
        }
        Update: {
          created_at?: string
          deck_id?: string
          file_name?: string | null
          id?: string
          mime_type?: string | null
          page_count?: number | null
          preview_manifest?: NonNullable<Json>
          size_bytes?: number | null
          storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "marketing_deck_files_deck_id_fkey"
            columns: ["deck_id"]
            isOneToOne: false
            referencedRelation: "marketing_decks"
            referencedColumns: ["id"]
          },
        ]
      }
      marketing_decks: {
        Row: {
          audience: string | null
          created_at: string
          external_url: string | null
          format: string
          id: string
          language: Database["public"]["Enums"]["marketing_language"]
          notes: string | null
          parent_deck_id: string | null
          public_link: string | null
          purpose: Database["public"]["Enums"]["deck_purpose"]
          status: string
          storage_path: string | null
          tags: string[]
          title: string
          updated_at: string
          version: string | null
          version_number: number
        }
        ComputedFields: never
        Insert: {
          audience?: string | null
          created_at?: string
          external_url?: string | null
          format?: string
          id?: string
          language?: Database["public"]["Enums"]["marketing_language"]
          notes?: string | null
          parent_deck_id?: string | null
          public_link?: string | null
          purpose?: Database["public"]["Enums"]["deck_purpose"]
          status?: string
          storage_path?: string | null
          tags?: string[]
          title: string
          updated_at?: string
          version?: string | null
          version_number?: number
        }
        Update: {
          audience?: string | null
          created_at?: string
          external_url?: string | null
          format?: string
          id?: string
          language?: Database["public"]["Enums"]["marketing_language"]
          notes?: string | null
          parent_deck_id?: string | null
          public_link?: string | null
          purpose?: Database["public"]["Enums"]["deck_purpose"]
          status?: string
          storage_path?: string | null
          tags?: string[]
          title?: string
          updated_at?: string
          version?: string | null
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "marketing_decks_parent_deck_id_fkey"
            columns: ["parent_deck_id"]
            isOneToOne: false
            referencedRelation: "marketing_decks"
            referencedColumns: ["id"]
          },
        ]
      }
      marketing_metricas: {
        Row: {
          alcance_promedio: number | null
          composer_id: string | null
          created_at: string
          crecimiento_mes: number | null
          crecimiento_pct: number | null
          id: string
          mejor_publicacion_url: string | null
          periodo: string
          plataforma: string
          publicaciones_mes: number | null
          seguidores: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          alcance_promedio?: number | null
          composer_id?: string | null
          created_at?: string
          crecimiento_mes?: number | null
          crecimiento_pct?: number | null
          id?: string
          mejor_publicacion_url?: string | null
          periodo?: string
          plataforma: string
          publicaciones_mes?: number | null
          seguidores?: number | null
          updated_at?: string
        }
        Update: {
          alcance_promedio?: number | null
          composer_id?: string | null
          created_at?: string
          crecimiento_mes?: number | null
          crecimiento_pct?: number | null
          id?: string
          mejor_publicacion_url?: string | null
          periodo?: string
          plataforma?: string
          publicaciones_mes?: number | null
          seguidores?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "marketing_metricas_composer_id_fkey"
            columns: ["composer_id"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
        ]
      }
      music_styles: {
        Row: {
          id: string
          label_ca: string | null
          label_en: string | null
          label_es: string
          position: number
          slug: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          label_ca?: string | null
          label_en?: string | null
          label_es: string
          position?: number
          slug: string
        }
        Update: {
          id?: string
          label_ca?: string | null
          label_en?: string | null
          label_es?: string
          position?: number
          slug?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          action_id: string | null
          body: string | null
          created_at: string
          id: string
          kind: string
          link: string | null
          read_at: string | null
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action_id?: string | null
          body?: string | null
          created_at?: string
          id?: string
          kind: string
          link?: string | null
          read_at?: string | null
          title: string
          user_id: string
        }
        Update: {
          action_id?: string | null
          body?: string | null
          created_at?: string
          id?: string
          kind?: string
          link?: string | null
          read_at?: string | null
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_action_id_fkey"
            columns: ["action_id"]
            isOneToOne: false
            referencedRelation: "actions"
            referencedColumns: ["id"]
          },
        ]
      }
      obligaciones_comunicacion: {
        Row: {
          contrato_vinculado: string | null
          created_at: string
          descripcion: string
          estado: Database["public"]["Enums"]["obligacion_estado"]
          fecha_limite: string
          id: string
          notas: string | null
          produccion_vinculada: string | null
          representado_vinculado: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          contrato_vinculado?: string | null
          created_at?: string
          descripcion: string
          estado?: Database["public"]["Enums"]["obligacion_estado"]
          fecha_limite: string
          id?: string
          notas?: string | null
          produccion_vinculada?: string | null
          representado_vinculado?: string | null
          updated_at?: string
        }
        Update: {
          contrato_vinculado?: string | null
          created_at?: string
          descripcion?: string
          estado?: Database["public"]["Enums"]["obligacion_estado"]
          fecha_limite?: string
          id?: string
          notas?: string | null
          produccion_vinculada?: string | null
          representado_vinculado?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "obligaciones_comunicacion_contrato_vinculado_fkey"
            columns: ["contrato_vinculado"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "obligaciones_comunicacion_produccion_vinculada_fkey"
            columns: ["produccion_vinculada"]
            isOneToOne: false
            referencedRelation: "productions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "obligaciones_comunicacion_produccion_vinculada_fkey"
            columns: ["produccion_vinculada"]
            isOneToOne: false
            referencedRelation: "productions_roster_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "obligaciones_comunicacion_representado_vinculado_fkey"
            columns: ["representado_vinculado"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
        ]
      }
      onboarding_progress: {
        Row: {
          completed_at: string | null
          last_position: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          last_position?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          last_position?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      onboarding_slides: {
        Row: {
          body: string
          chapter: string
          created_at: string
          id: string
          lang: string
          layout: string
          media: NonNullable<Json>
          position: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body?: string
          chapter?: string
          created_at?: string
          id?: string
          lang?: string
          layout?: string
          media?: NonNullable<Json>
          position?: number
          title?: string
          updated_at?: string
        }
        Update: {
          body?: string
          chapter?: string
          created_at?: string
          id?: string
          lang?: string
          layout?: string
          media?: NonNullable<Json>
          position?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      oportunidades_festivales: {
        Row: {
          ciudad: string | null
          created_at: string
          edicion: string | null
          estado: Database["public"]["Enums"]["festival_estado"]
          fecha_deadline_inscripcion: string
          fecha_fin: string | null
          fecha_inicio: string | null
          id: string
          institucion_id: string | null
          nombre_festival: string
          notas: string | null
          pais: string | null
          produccion_vinculada: string | null
          representado_vinculado: string | null
          resultado_notas: string | null
          tier: Database["public"]["Enums"]["festival_tier"]
          tipo: Database["public"]["Enums"]["festival_tipo"]
          updated_at: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          ciudad?: string | null
          created_at?: string
          edicion?: string | null
          estado?: Database["public"]["Enums"]["festival_estado"]
          fecha_deadline_inscripcion: string
          fecha_fin?: string | null
          fecha_inicio?: string | null
          id?: string
          institucion_id?: string | null
          nombre_festival: string
          notas?: string | null
          pais?: string | null
          produccion_vinculada?: string | null
          representado_vinculado?: string | null
          resultado_notas?: string | null
          tier?: Database["public"]["Enums"]["festival_tier"]
          tipo?: Database["public"]["Enums"]["festival_tipo"]
          updated_at?: string
          url?: string | null
        }
        Update: {
          ciudad?: string | null
          created_at?: string
          edicion?: string | null
          estado?: Database["public"]["Enums"]["festival_estado"]
          fecha_deadline_inscripcion?: string
          fecha_fin?: string | null
          fecha_inicio?: string | null
          id?: string
          institucion_id?: string | null
          nombre_festival?: string
          notas?: string | null
          pais?: string | null
          produccion_vinculada?: string | null
          representado_vinculado?: string | null
          resultado_notas?: string | null
          tier?: Database["public"]["Enums"]["festival_tier"]
          tipo?: Database["public"]["Enums"]["festival_tipo"]
          updated_at?: string
          url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "oportunidades_festivales_institucion_id_fkey"
            columns: ["institucion_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "oportunidades_festivales_produccion_vinculada_fkey"
            columns: ["produccion_vinculada"]
            isOneToOne: false
            referencedRelation: "productions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "oportunidades_festivales_produccion_vinculada_fkey"
            columns: ["produccion_vinculada"]
            isOneToOne: false
            referencedRelation: "productions_roster_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "oportunidades_festivales_representado_vinculado_fkey"
            columns: ["representado_vinculado"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
        ]
      }
      oportunidades_pitch_composers: {
        Row: {
          composer_id: string
          pitch_id: string
        }
        ComputedFields: never
        Insert: {
          composer_id: string
          pitch_id: string
        }
        Update: {
          composer_id?: string
          pitch_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "oportunidades_pitch_composers_composer_id_fkey"
            columns: ["composer_id"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "oportunidades_pitch_composers_pitch_id_fkey"
            columns: ["pitch_id"]
            isOneToOne: false
            referencedRelation: "oportunidades_pitches"
            referencedColumns: ["id"]
          },
        ]
      }
      oportunidades_pitches: {
        Row: {
          archivado_at: string | null
          archivado_by: string | null
          archivado_motivo: string | null
          created_at: string
          estado: string
          fecha_pitch: string | null
          fecha_seguimiento: string | null
          id: string
          notas: string | null
          oportunidad_id: string | null
          partner_destinatario: string | null
          presupuesto_estimado: number | null
          produccion_id: string | null
          proyecto_vinculado: string | null
          responsable_id: string | null
          tipo: string
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archivado_at?: string | null
          archivado_by?: string | null
          archivado_motivo?: string | null
          created_at?: string
          estado?: string
          fecha_pitch?: string | null
          fecha_seguimiento?: string | null
          id?: string
          notas?: string | null
          oportunidad_id?: string | null
          partner_destinatario?: string | null
          presupuesto_estimado?: number | null
          produccion_id?: string | null
          proyecto_vinculado?: string | null
          responsable_id?: string | null
          tipo?: string
          titulo: string
          updated_at?: string
        }
        Update: {
          archivado_at?: string | null
          archivado_by?: string | null
          archivado_motivo?: string | null
          created_at?: string
          estado?: string
          fecha_pitch?: string | null
          fecha_seguimiento?: string | null
          id?: string
          notas?: string | null
          oportunidad_id?: string | null
          partner_destinatario?: string | null
          presupuesto_estimado?: number | null
          produccion_id?: string | null
          proyecto_vinculado?: string | null
          responsable_id?: string | null
          tipo?: string
          titulo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "oportunidades_pitches_oportunidad_id_fkey"
            columns: ["oportunidad_id"]
            isOneToOne: false
            referencedRelation: "opportunities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "oportunidades_pitches_partner_destinatario_fkey"
            columns: ["partner_destinatario"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "oportunidades_pitches_produccion_id_fkey"
            columns: ["produccion_id"]
            isOneToOne: false
            referencedRelation: "productions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "oportunidades_pitches_produccion_id_fkey"
            columns: ["produccion_id"]
            isOneToOne: false
            referencedRelation: "productions_roster_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "oportunidades_pitches_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "ic_team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "oportunidades_pitches_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
        ]
      }
      oportunidades_premios: {
        Row: {
          categoria: string | null
          created_at: string
          edicion: string | null
          estado: Database["public"]["Enums"]["premio_estado"]
          fecha_apertura_candidaturas: string | null
          fecha_gala_fallo: string | null
          fecha_limite_inscripcion: string
          id: string
          institucion_id: string | null
          nombre_premio: string
          notas: string | null
          pais: string | null
          produccion_vinculada: string | null
          representado_vinculado: string | null
          resultado_notas: string | null
          updated_at: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          categoria?: string | null
          created_at?: string
          edicion?: string | null
          estado?: Database["public"]["Enums"]["premio_estado"]
          fecha_apertura_candidaturas?: string | null
          fecha_gala_fallo?: string | null
          fecha_limite_inscripcion: string
          id?: string
          institucion_id?: string | null
          nombre_premio: string
          notas?: string | null
          pais?: string | null
          produccion_vinculada?: string | null
          representado_vinculado?: string | null
          resultado_notas?: string | null
          updated_at?: string
          url?: string | null
        }
        Update: {
          categoria?: string | null
          created_at?: string
          edicion?: string | null
          estado?: Database["public"]["Enums"]["premio_estado"]
          fecha_apertura_candidaturas?: string | null
          fecha_gala_fallo?: string | null
          fecha_limite_inscripcion?: string
          id?: string
          institucion_id?: string | null
          nombre_premio?: string
          notas?: string | null
          pais?: string | null
          produccion_vinculada?: string | null
          representado_vinculado?: string | null
          resultado_notas?: string | null
          updated_at?: string
          url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "oportunidades_premios_institucion_id_fkey"
            columns: ["institucion_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "oportunidades_premios_produccion_vinculada_fkey"
            columns: ["produccion_vinculada"]
            isOneToOne: false
            referencedRelation: "productions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "oportunidades_premios_produccion_vinculada_fkey"
            columns: ["produccion_vinculada"]
            isOneToOne: false
            referencedRelation: "productions_roster_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "oportunidades_premios_representado_vinculado_fkey"
            columns: ["representado_vinculado"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
        ]
      }
      oportunidades_prensa: {
        Row: {
          ambito: string | null
          created_at: string
          estado: string
          fecha_deadline: string | null
          fecha_publicacion_prevista: string | null
          id: string
          iniciativa: Database["public"]["Enums"]["prensa_iniciativa"]
          medio_vinculado: string | null
          medios_destinatarios: string | null
          nombre: string
          notas: string | null
          produccion_vinculada: string | null
          representado_vinculado: string | null
          resultado_notas: string | null
          tipo: string | null
          updated_at: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          ambito?: string | null
          created_at?: string
          estado?: string
          fecha_deadline?: string | null
          fecha_publicacion_prevista?: string | null
          id?: string
          iniciativa?: Database["public"]["Enums"]["prensa_iniciativa"]
          medio_vinculado?: string | null
          medios_destinatarios?: string | null
          nombre: string
          notas?: string | null
          produccion_vinculada?: string | null
          representado_vinculado?: string | null
          resultado_notas?: string | null
          tipo?: string | null
          updated_at?: string
          url?: string | null
        }
        Update: {
          ambito?: string | null
          created_at?: string
          estado?: string
          fecha_deadline?: string | null
          fecha_publicacion_prevista?: string | null
          id?: string
          iniciativa?: Database["public"]["Enums"]["prensa_iniciativa"]
          medio_vinculado?: string | null
          medios_destinatarios?: string | null
          nombre?: string
          notas?: string | null
          produccion_vinculada?: string | null
          representado_vinculado?: string | null
          resultado_notas?: string | null
          tipo?: string | null
          updated_at?: string
          url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "oportunidades_prensa_medio_vinculado_fkey"
            columns: ["medio_vinculado"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "oportunidades_prensa_produccion_vinculada_fkey"
            columns: ["produccion_vinculada"]
            isOneToOne: false
            referencedRelation: "productions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "oportunidades_prensa_produccion_vinculada_fkey"
            columns: ["produccion_vinculada"]
            isOneToOne: false
            referencedRelation: "productions_roster_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "oportunidades_prensa_representado_vinculado_fkey"
            columns: ["representado_vinculado"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
        ]
      }
      oportunidades_subvenciones: {
        Row: {
          alegaciones_necesarias: boolean
          ambito: Database["public"]["Enums"]["subvencion_ambito"]
          anticipo_cobrado: number | null
          aportacion_propia: number | null
          asesor_externo: string | null
          auditor_requerido: boolean
          certificado_digital_necesario: boolean
          condiciones_particulares: string | null
          created_at: string
          cuenta_justificativa_requerida: boolean
          documentos_generacion_libre: string | null
          documentos_modelo_oficial: string | null
          empresa_solicitante: string | null
          estado: string
          evidencias_proyecto_requeridas: boolean
          existe_anticipo: boolean
          expediente_cerrado: boolean
          facturas_requeridas: boolean
          fecha_aceptacion: string | null
          fecha_anticipo: string | null
          fecha_apertura: string | null
          fecha_cobro_anticipo_estimada: string | null
          fecha_cobro_estimada: string | null
          fecha_cobro_final_estimada: string | null
          fecha_cobro_real: string | null
          fecha_limite_alegaciones: string | null
          fecha_limite_justificacion: string | null
          fecha_limite_solicitud: string | null
          fecha_presentacion_justificacion: string | null
          fecha_resolucion: string | null
          fecha_resolucion_definitiva: string | null
          fecha_resolucion_provisional: string | null
          firma_requerida: boolean
          forma_presentacion: string | null
          formato_archivo: string | null
          formulario_presentacion: string | null
          gasto_elegible_previsto: number | null
          id: string
          idioma_presentacion: string | null
          importe_aceptado: number | null
          importe_anticipo: number | null
          importe_cobrado: number | null
          importe_concedido: number | null
          importe_financiar_empresa: number | null
          importe_justificado: number | null
          importe_maximo: number | null
          importe_provisional: number | null
          importe_solicitado: number | null
          institucion_id: string | null
          institucion_nombre: string | null
          iva_subvencionable: boolean
          justificacion_preparada: boolean
          justificacion_presentada: boolean
          justificantes_bancarios_requeridos: boolean
          max_paginas_memoria: number | null
          max_tamano_archivos: string | null
          memoria_final_requerida: boolean
          modalidad_justificacion: string | null
          nombre_convocatoria: string
          nombre_corto: string
          nominas_tc_requeridos: boolean
          notas: string | null
          numero_expediente: string | null
          numero_ofertas_exigidas: number | null
          numero_registro: string | null
          obligaciones_publicidad: string | null
          otra_documentacion_conservar: string | null
          otros_financiadores: string | null
          particularidades: string | null
          periodo_ejecucion_fin: string | null
          periodo_ejecucion_inicio: string | null
          porcentaje_anticipo: number | null
          porcentaje_concedido: number | null
          porcentaje_solicitado: number | null
          porcentaje_subvencionable: number | null
          portal_presentacion: string | null
          presentada_fecha: string | null
          presentada_hora: string | null
          presentada_por_person_id: string | null
          presupuesto_maximo: number | null
          presupuesto_minimo: number | null
          presupuesto_total_proyecto: number | null
          proyecto_vinculado: string | null
          quien_puede_firmar: string | null
          reglas_no_olvidar: string | null
          representado_vinculado: string | null
          requerimientos: string | null
          requisitos: string | null
          responsable_justificacion_person_id: string | null
          responsable_person_id: string | null
          resultado_provisional: string | null
          saldo_pendiente: number | null
          tipo: Database["public"]["Enums"]["subvencion_tipo"]
          updated_at: string
          url_convocatoria: string | null
          url_tramitacion: string | null
        }
        ComputedFields: never
        Insert: {
          alegaciones_necesarias?: boolean
          ambito?: Database["public"]["Enums"]["subvencion_ambito"]
          anticipo_cobrado?: number | null
          aportacion_propia?: number | null
          asesor_externo?: string | null
          auditor_requerido?: boolean
          certificado_digital_necesario?: boolean
          condiciones_particulares?: string | null
          created_at?: string
          cuenta_justificativa_requerida?: boolean
          documentos_generacion_libre?: string | null
          documentos_modelo_oficial?: string | null
          empresa_solicitante?: string | null
          estado?: string
          evidencias_proyecto_requeridas?: boolean
          existe_anticipo?: boolean
          expediente_cerrado?: boolean
          facturas_requeridas?: boolean
          fecha_aceptacion?: string | null
          fecha_anticipo?: string | null
          fecha_apertura?: string | null
          fecha_cobro_anticipo_estimada?: string | null
          fecha_cobro_estimada?: string | null
          fecha_cobro_final_estimada?: string | null
          fecha_cobro_real?: string | null
          fecha_limite_alegaciones?: string | null
          fecha_limite_justificacion?: string | null
          fecha_limite_solicitud?: string | null
          fecha_presentacion_justificacion?: string | null
          fecha_resolucion?: string | null
          fecha_resolucion_definitiva?: string | null
          fecha_resolucion_provisional?: string | null
          firma_requerida?: boolean
          forma_presentacion?: string | null
          formato_archivo?: string | null
          formulario_presentacion?: string | null
          gasto_elegible_previsto?: number | null
          id?: string
          idioma_presentacion?: string | null
          importe_aceptado?: number | null
          importe_anticipo?: number | null
          importe_cobrado?: number | null
          importe_concedido?: number | null
          importe_financiar_empresa?: number | null
          importe_justificado?: number | null
          importe_maximo?: number | null
          importe_provisional?: number | null
          importe_solicitado?: number | null
          institucion_id?: string | null
          institucion_nombre?: string | null
          iva_subvencionable?: boolean
          justificacion_preparada?: boolean
          justificacion_presentada?: boolean
          justificantes_bancarios_requeridos?: boolean
          max_paginas_memoria?: number | null
          max_tamano_archivos?: string | null
          memoria_final_requerida?: boolean
          modalidad_justificacion?: string | null
          nombre_convocatoria: string
          nombre_corto: string
          nominas_tc_requeridos?: boolean
          notas?: string | null
          numero_expediente?: string | null
          numero_ofertas_exigidas?: number | null
          numero_registro?: string | null
          obligaciones_publicidad?: string | null
          otra_documentacion_conservar?: string | null
          otros_financiadores?: string | null
          particularidades?: string | null
          periodo_ejecucion_fin?: string | null
          periodo_ejecucion_inicio?: string | null
          porcentaje_anticipo?: number | null
          porcentaje_concedido?: number | null
          porcentaje_solicitado?: number | null
          porcentaje_subvencionable?: number | null
          portal_presentacion?: string | null
          presentada_fecha?: string | null
          presentada_hora?: string | null
          presentada_por_person_id?: string | null
          presupuesto_maximo?: number | null
          presupuesto_minimo?: number | null
          presupuesto_total_proyecto?: number | null
          proyecto_vinculado?: string | null
          quien_puede_firmar?: string | null
          reglas_no_olvidar?: string | null
          representado_vinculado?: string | null
          requerimientos?: string | null
          requisitos?: string | null
          responsable_justificacion_person_id?: string | null
          responsable_person_id?: string | null
          resultado_provisional?: string | null
          saldo_pendiente?: number | null
          tipo?: Database["public"]["Enums"]["subvencion_tipo"]
          updated_at?: string
          url_convocatoria?: string | null
          url_tramitacion?: string | null
        }
        Update: {
          alegaciones_necesarias?: boolean
          ambito?: Database["public"]["Enums"]["subvencion_ambito"]
          anticipo_cobrado?: number | null
          aportacion_propia?: number | null
          asesor_externo?: string | null
          auditor_requerido?: boolean
          certificado_digital_necesario?: boolean
          condiciones_particulares?: string | null
          created_at?: string
          cuenta_justificativa_requerida?: boolean
          documentos_generacion_libre?: string | null
          documentos_modelo_oficial?: string | null
          empresa_solicitante?: string | null
          estado?: string
          evidencias_proyecto_requeridas?: boolean
          existe_anticipo?: boolean
          expediente_cerrado?: boolean
          facturas_requeridas?: boolean
          fecha_aceptacion?: string | null
          fecha_anticipo?: string | null
          fecha_apertura?: string | null
          fecha_cobro_anticipo_estimada?: string | null
          fecha_cobro_estimada?: string | null
          fecha_cobro_final_estimada?: string | null
          fecha_cobro_real?: string | null
          fecha_limite_alegaciones?: string | null
          fecha_limite_justificacion?: string | null
          fecha_limite_solicitud?: string | null
          fecha_presentacion_justificacion?: string | null
          fecha_resolucion?: string | null
          fecha_resolucion_definitiva?: string | null
          fecha_resolucion_provisional?: string | null
          firma_requerida?: boolean
          forma_presentacion?: string | null
          formato_archivo?: string | null
          formulario_presentacion?: string | null
          gasto_elegible_previsto?: number | null
          id?: string
          idioma_presentacion?: string | null
          importe_aceptado?: number | null
          importe_anticipo?: number | null
          importe_cobrado?: number | null
          importe_concedido?: number | null
          importe_financiar_empresa?: number | null
          importe_justificado?: number | null
          importe_maximo?: number | null
          importe_provisional?: number | null
          importe_solicitado?: number | null
          institucion_id?: string | null
          institucion_nombre?: string | null
          iva_subvencionable?: boolean
          justificacion_preparada?: boolean
          justificacion_presentada?: boolean
          justificantes_bancarios_requeridos?: boolean
          max_paginas_memoria?: number | null
          max_tamano_archivos?: string | null
          memoria_final_requerida?: boolean
          modalidad_justificacion?: string | null
          nombre_convocatoria?: string
          nombre_corto?: string
          nominas_tc_requeridos?: boolean
          notas?: string | null
          numero_expediente?: string | null
          numero_ofertas_exigidas?: number | null
          numero_registro?: string | null
          obligaciones_publicidad?: string | null
          otra_documentacion_conservar?: string | null
          otros_financiadores?: string | null
          particularidades?: string | null
          periodo_ejecucion_fin?: string | null
          periodo_ejecucion_inicio?: string | null
          porcentaje_anticipo?: number | null
          porcentaje_concedido?: number | null
          porcentaje_solicitado?: number | null
          porcentaje_subvencionable?: number | null
          portal_presentacion?: string | null
          presentada_fecha?: string | null
          presentada_hora?: string | null
          presentada_por_person_id?: string | null
          presupuesto_maximo?: number | null
          presupuesto_minimo?: number | null
          presupuesto_total_proyecto?: number | null
          proyecto_vinculado?: string | null
          quien_puede_firmar?: string | null
          reglas_no_olvidar?: string | null
          representado_vinculado?: string | null
          requerimientos?: string | null
          requisitos?: string | null
          responsable_justificacion_person_id?: string | null
          responsable_person_id?: string | null
          resultado_provisional?: string | null
          saldo_pendiente?: number | null
          tipo?: Database["public"]["Enums"]["subvencion_tipo"]
          updated_at?: string
          url_convocatoria?: string | null
          url_tramitacion?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "oportunidades_subvenciones_institucion_id_fkey"
            columns: ["institucion_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "oportunidades_subvenciones_presentada_por_person_id_fkey"
            columns: ["presentada_por_person_id"]
            isOneToOne: false
            referencedRelation: "ic_team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "oportunidades_subvenciones_presentada_por_person_id_fkey"
            columns: ["presentada_por_person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "oportunidades_subvenciones_representado_vinculado_fkey"
            columns: ["representado_vinculado"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "oportunidades_subvenciones_responsable_justificacion_perso_fkey"
            columns: ["responsable_justificacion_person_id"]
            isOneToOne: false
            referencedRelation: "ic_team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "oportunidades_subvenciones_responsable_justificacion_perso_fkey"
            columns: ["responsable_justificacion_person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "oportunidades_subvenciones_responsable_person_id_fkey"
            columns: ["responsable_person_id"]
            isOneToOne: false
            referencedRelation: "ic_team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "oportunidades_subvenciones_responsable_person_id_fkey"
            columns: ["responsable_person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
        ]
      }
      opportunities: {
        Row: {
          archived_at: string | null
          archived_by: string | null
          archived_reason: string | null
          created_at: string
          detected_date: string | null
          director_id: string | null
          director_text: string | null
          es_coproduccion: boolean
          estimated_value: number | null
          expected_close_date: string | null
          fase: Database["public"]["Enums"]["opp_phase"] | null
          fecha_estreno: string | null
          fecha_rodaje: string | null
          financiacion_publica: string | null
          fuente_url: string | null
          genero_produccion:
            | Database["public"]["Enums"]["opp_production_genre"]
            | null
          id: string
          kept_at: string | null
          kind: Database["public"]["Enums"]["opportunity_kind"]
          last_contact_date: string | null
          notes: string | null
          origen: string | null
          paises: string[]
          partner_company_id: string | null
          partner_name: string | null
          presupuesto_max: number | null
          presupuesto_min: number | null
          presupuesto_texto: string | null
          prioridad: Database["public"]["Enums"]["opp_priority"] | null
          probability_pct: number | null
          productora_aie: string | null
          referido_por_composer_id: string | null
          reparto: string | null
          responsible_person_id: string | null
          statuses: Database["public"]["Enums"]["opportunity_status"][]
          target_production_id: string | null
          target_production_text: string | null
          tipo_produccion:
            | Database["public"]["Enums"]["opp_production_type"]
            | null
          title: string
          titulo_alt: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          archived_by?: string | null
          archived_reason?: string | null
          created_at?: string
          detected_date?: string | null
          director_id?: string | null
          director_text?: string | null
          es_coproduccion?: boolean
          estimated_value?: number | null
          expected_close_date?: string | null
          fase?: Database["public"]["Enums"]["opp_phase"] | null
          fecha_estreno?: string | null
          fecha_rodaje?: string | null
          financiacion_publica?: string | null
          fuente_url?: string | null
          genero_produccion?:
            | Database["public"]["Enums"]["opp_production_genre"]
            | null
          id?: string
          kept_at?: string | null
          kind?: Database["public"]["Enums"]["opportunity_kind"]
          last_contact_date?: string | null
          notes?: string | null
          origen?: string | null
          paises?: string[]
          partner_company_id?: string | null
          partner_name?: string | null
          presupuesto_max?: number | null
          presupuesto_min?: number | null
          presupuesto_texto?: string | null
          prioridad?: Database["public"]["Enums"]["opp_priority"] | null
          probability_pct?: number | null
          productora_aie?: string | null
          referido_por_composer_id?: string | null
          reparto?: string | null
          responsible_person_id?: string | null
          statuses?: Database["public"]["Enums"]["opportunity_status"][]
          target_production_id?: string | null
          target_production_text?: string | null
          tipo_produccion?:
            | Database["public"]["Enums"]["opp_production_type"]
            | null
          title: string
          titulo_alt?: string | null
          updated_at?: string
        }
        Update: {
          archived_at?: string | null
          archived_by?: string | null
          archived_reason?: string | null
          created_at?: string
          detected_date?: string | null
          director_id?: string | null
          director_text?: string | null
          es_coproduccion?: boolean
          estimated_value?: number | null
          expected_close_date?: string | null
          fase?: Database["public"]["Enums"]["opp_phase"] | null
          fecha_estreno?: string | null
          fecha_rodaje?: string | null
          financiacion_publica?: string | null
          fuente_url?: string | null
          genero_produccion?:
            | Database["public"]["Enums"]["opp_production_genre"]
            | null
          id?: string
          kept_at?: string | null
          kind?: Database["public"]["Enums"]["opportunity_kind"]
          last_contact_date?: string | null
          notes?: string | null
          origen?: string | null
          paises?: string[]
          partner_company_id?: string | null
          partner_name?: string | null
          presupuesto_max?: number | null
          presupuesto_min?: number | null
          presupuesto_texto?: string | null
          prioridad?: Database["public"]["Enums"]["opp_priority"] | null
          probability_pct?: number | null
          productora_aie?: string | null
          referido_por_composer_id?: string | null
          reparto?: string | null
          responsible_person_id?: string | null
          statuses?: Database["public"]["Enums"]["opportunity_status"][]
          target_production_id?: string | null
          target_production_text?: string | null
          tipo_produccion?:
            | Database["public"]["Enums"]["opp_production_type"]
            | null
          title?: string
          titulo_alt?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "opportunities_director_id_fkey"
            columns: ["director_id"]
            isOneToOne: false
            referencedRelation: "directors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "opportunities_partner_company_id_fkey"
            columns: ["partner_company_id"]
            isOneToOne: false
            referencedRelation: "production_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "opportunities_referido_por_composer_id_fkey"
            columns: ["referido_por_composer_id"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "opportunities_responsible_person_id_fkey"
            columns: ["responsible_person_id"]
            isOneToOne: false
            referencedRelation: "ic_team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "opportunities_responsible_person_id_fkey"
            columns: ["responsible_person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "opportunities_target_production_id_fkey"
            columns: ["target_production_id"]
            isOneToOne: false
            referencedRelation: "productions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "opportunities_target_production_id_fkey"
            columns: ["target_production_id"]
            isOneToOne: false
            referencedRelation: "productions_roster_view"
            referencedColumns: ["id"]
          },
        ]
      }
      opportunity_actions: {
        Row: {
          created_at: string
          done: boolean
          done_at: string | null
          due_date: string | null
          id: string
          notes: string | null
          opportunity_id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          done?: boolean
          done_at?: string | null
          due_date?: string | null
          id?: string
          notes?: string | null
          opportunity_id: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          done?: boolean
          done_at?: string | null
          due_date?: string | null
          id?: string
          notes?: string | null
          opportunity_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "opportunity_actions_opportunity_id_fkey"
            columns: ["opportunity_id"]
            isOneToOne: false
            referencedRelation: "opportunities"
            referencedColumns: ["id"]
          },
        ]
      }
      opportunity_candidates: {
        Row: {
          composer_id: string
          created_at: string
          id: string
          note: string | null
          opportunity_id: string
        }
        ComputedFields: never
        Insert: {
          composer_id: string
          created_at?: string
          id?: string
          note?: string | null
          opportunity_id: string
        }
        Update: {
          composer_id?: string
          created_at?: string
          id?: string
          note?: string | null
          opportunity_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "opportunity_candidates_composer_id_fkey"
            columns: ["composer_id"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "opportunity_candidates_opportunity_id_fkey"
            columns: ["opportunity_id"]
            isOneToOne: false
            referencedRelation: "opportunities"
            referencedColumns: ["id"]
          },
        ]
      }
      opportunity_partner_companies: {
        Row: {
          company_id: string
          created_at: string
          id: string
          is_primary: boolean
          opportunity_id: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          id?: string
          is_primary?: boolean
          opportunity_id: string
        }
        Update: {
          company_id?: string
          created_at?: string
          id?: string
          is_primary?: boolean
          opportunity_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "opportunity_partner_companies_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "production_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "opportunity_partner_companies_opportunity_id_fkey"
            columns: ["opportunity_id"]
            isOneToOne: false
            referencedRelation: "opportunities"
            referencedColumns: ["id"]
          },
        ]
      }
      outreach_templates: {
        Row: {
          body_md: string | null
          created_at: string
          id: string
          kind: Database["public"]["Enums"]["outreach_template_kind"]
          language: Database["public"]["Enums"]["marketing_language"]
          notes: string | null
          subject: string | null
          title: string
          updated_at: string
          variables: string[]
        }
        ComputedFields: never
        Insert: {
          body_md?: string | null
          created_at?: string
          id?: string
          kind?: Database["public"]["Enums"]["outreach_template_kind"]
          language?: Database["public"]["Enums"]["marketing_language"]
          notes?: string | null
          subject?: string | null
          title: string
          updated_at?: string
          variables?: string[]
        }
        Update: {
          body_md?: string | null
          created_at?: string
          id?: string
          kind?: Database["public"]["Enums"]["outreach_template_kind"]
          language?: Database["public"]["Enums"]["marketing_language"]
          notes?: string | null
          subject?: string | null
          title?: string
          updated_at?: string
          variables?: string[]
        }
        Relationships: []
      }
      partners: {
        Row: {
          ambito: Database["public"]["Enums"]["partner_ambito"] | null
          archived_at: string | null
          archived_reason: string | null
          ciudad: string | null
          contacto_email: string | null
          contacto_principal: string | null
          contacto_telefono: string | null
          created_at: string
          fuente_externa_id: string | null
          id: string
          nombre: string
          notas: string | null
          pais: string | null
          relacion_ic: string | null
          source_id: string | null
          source_table: string | null
          subtipo: string | null
          tipo: Database["public"]["Enums"]["partner_tipo"]
          tipo_apoyo: string[]
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          ambito?: Database["public"]["Enums"]["partner_ambito"] | null
          archived_at?: string | null
          archived_reason?: string | null
          ciudad?: string | null
          contacto_email?: string | null
          contacto_principal?: string | null
          contacto_telefono?: string | null
          created_at?: string
          fuente_externa_id?: string | null
          id?: string
          nombre: string
          notas?: string | null
          pais?: string | null
          relacion_ic?: string | null
          source_id?: string | null
          source_table?: string | null
          subtipo?: string | null
          tipo?: Database["public"]["Enums"]["partner_tipo"]
          tipo_apoyo?: string[]
          updated_at?: string
          website?: string | null
        }
        Update: {
          ambito?: Database["public"]["Enums"]["partner_ambito"] | null
          archived_at?: string | null
          archived_reason?: string | null
          ciudad?: string | null
          contacto_email?: string | null
          contacto_principal?: string | null
          contacto_telefono?: string | null
          created_at?: string
          fuente_externa_id?: string | null
          id?: string
          nombre?: string
          notas?: string | null
          pais?: string | null
          relacion_ic?: string | null
          source_id?: string | null
          source_table?: string | null
          subtipo?: string | null
          tipo?: Database["public"]["Enums"]["partner_tipo"]
          tipo_apoyo?: string[]
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
      people: {
        Row: {
          agent_active: boolean
          agent_description: string | null
          agent_last_used_at: string | null
          assistant_model: string
          assistant_persona: string | null
          composer_id: string | null
          contract_end: string | null
          contract_fee_amount: number | null
          contract_fee_period: string | null
          contract_notes: string | null
          contract_salary_annual: number | null
          contract_start: string | null
          contract_type: Database["public"]["Enums"]["contrato_ic_tipo"] | null
          created_at: string
          email: string | null
          full_name: string
          ic_roles: Database["public"]["Enums"]["ic_rol"][]
          id: string
          is_virtual_assistant: boolean
          last_name: string | null
          notes: string | null
          phone: string | null
          photo_path: string | null
          role: Database["public"]["Enums"]["person_role"]
          role_description: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          agent_active?: boolean
          agent_description?: string | null
          agent_last_used_at?: string | null
          assistant_model?: string
          assistant_persona?: string | null
          composer_id?: string | null
          contract_end?: string | null
          contract_fee_amount?: number | null
          contract_fee_period?: string | null
          contract_notes?: string | null
          contract_salary_annual?: number | null
          contract_start?: string | null
          contract_type?: Database["public"]["Enums"]["contrato_ic_tipo"] | null
          created_at?: string
          email?: string | null
          full_name: string
          ic_roles?: Database["public"]["Enums"]["ic_rol"][]
          id?: string
          is_virtual_assistant?: boolean
          last_name?: string | null
          notes?: string | null
          phone?: string | null
          photo_path?: string | null
          role: Database["public"]["Enums"]["person_role"]
          role_description?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          agent_active?: boolean
          agent_description?: string | null
          agent_last_used_at?: string | null
          assistant_model?: string
          assistant_persona?: string | null
          composer_id?: string | null
          contract_end?: string | null
          contract_fee_amount?: number | null
          contract_fee_period?: string | null
          contract_notes?: string | null
          contract_salary_annual?: number | null
          contract_start?: string | null
          contract_type?: Database["public"]["Enums"]["contrato_ic_tipo"] | null
          created_at?: string
          email?: string | null
          full_name?: string
          ic_roles?: Database["public"]["Enums"]["ic_rol"][]
          id?: string
          is_virtual_assistant?: boolean
          last_name?: string | null
          notes?: string | null
          phone?: string | null
          photo_path?: string | null
          role?: Database["public"]["Enums"]["person_role"]
          role_description?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "people_composer_id_fkey"
            columns: ["composer_id"]
            isOneToOne: true
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
        ]
      }
      person_ic_functions: {
        Row: {
          created_at: string
          function: Database["public"]["Enums"]["ic_team_function"]
          id: string
          person_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          function: Database["public"]["Enums"]["ic_team_function"]
          id?: string
          person_id: string
        }
        Update: {
          created_at?: string
          function?: Database["public"]["Enums"]["ic_team_function"]
          id?: string
          person_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "person_ic_functions_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "ic_team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "person_ic_functions_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
        ]
      }
      person_verifier_assignments: {
        Row: {
          created_at: string
          id: string
          kpi_review: string | null
          kpi_review_date: string | null
          objectives: string | null
          person_id: string
          position: number
          start_date: string | null
          updated_at: string
          verifier_person_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          kpi_review?: string | null
          kpi_review_date?: string | null
          objectives?: string | null
          person_id: string
          position?: number
          start_date?: string | null
          updated_at?: string
          verifier_person_id: string
        }
        Update: {
          created_at?: string
          id?: string
          kpi_review?: string | null
          kpi_review_date?: string | null
          objectives?: string | null
          person_id?: string
          position?: number
          start_date?: string | null
          updated_at?: string
          verifier_person_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "person_verifier_assignments_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "ic_team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "person_verifier_assignments_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "person_verifier_assignments_verifier_person_id_fkey"
            columns: ["verifier_person_id"]
            isOneToOne: false
            referencedRelation: "ic_team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "person_verifier_assignments_verifier_person_id_fkey"
            columns: ["verifier_person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
        ]
      }
      phase_catalog: {
        Row: {
          allows_multiple: boolean
          color_key: string
          created_at: string
          default_owner: string
          id: string
          is_premiere: boolean
          name: string
          position: number
          requires_detail: boolean
          requires_place: boolean
          slug: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          allows_multiple?: boolean
          color_key?: string
          created_at?: string
          default_owner?: string
          id?: string
          is_premiere?: boolean
          name: string
          position?: number
          requires_detail?: boolean
          requires_place?: boolean
          slug?: string | null
          updated_at?: string
        }
        Update: {
          allows_multiple?: boolean
          color_key?: string
          created_at?: string
          default_owner?: string
          id?: string
          is_premiere?: boolean
          name?: string
          position?: number
          requires_detail?: boolean
          requires_place?: boolean
          slug?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      plataforma_checklist: {
        Row: {
          actualizado: boolean
          composer_id: string | null
          created_at: string
          id: string
          plataforma: string
          ultima_actualizacion: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actualizado?: boolean
          composer_id?: string | null
          created_at?: string
          id?: string
          plataforma: string
          ultima_actualizacion?: string | null
          updated_at?: string
        }
        Update: {
          actualizado?: boolean
          composer_id?: string | null
          created_at?: string
          id?: string
          plataforma?: string
          ultima_actualizacion?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "plataforma_checklist_composer_id_fkey"
            columns: ["composer_id"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
        ]
      }
      platforms: {
        Row: {
          contact_name: string | null
          country: string | null
          created_at: string
          email: string | null
          id: string
          name: string
          notes: string | null
          phone: string | null
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          contact_name?: string | null
          country?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name: string
          notes?: string | null
          phone?: string | null
          updated_at?: string
          website?: string | null
        }
        Update: {
          contact_name?: string | null
          country?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name?: string
          notes?: string | null
          phone?: string | null
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
      press_clippings: {
        Row: {
          author: string | null
          composer_id: string | null
          created_at: string
          featured: boolean
          headline: string
          id: string
          language: Database["public"]["Enums"]["marketing_language"]
          notes: string | null
          outlet: string
          published_date: string | null
          screenshot_path: string | null
          tags: string[]
          updated_at: string
          url: string | null
          visible_to_composer: boolean
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          composer_id?: string | null
          created_at?: string
          featured?: boolean
          headline: string
          id?: string
          language?: Database["public"]["Enums"]["marketing_language"]
          notes?: string | null
          outlet: string
          published_date?: string | null
          screenshot_path?: string | null
          tags?: string[]
          updated_at?: string
          url?: string | null
          visible_to_composer?: boolean
        }
        Update: {
          author?: string | null
          composer_id?: string | null
          created_at?: string
          featured?: boolean
          headline?: string
          id?: string
          language?: Database["public"]["Enums"]["marketing_language"]
          notes?: string | null
          outlet?: string
          published_date?: string | null
          screenshot_path?: string | null
          tags?: string[]
          updated_at?: string
          url?: string | null
          visible_to_composer?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "press_clippings_composer_id_fkey"
            columns: ["composer_id"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
        ]
      }
      press_kits: {
        Row: {
          composer_id: string | null
          created_at: string
          external_url: string | null
          id: string
          language: Database["public"]["Enums"]["marketing_language"]
          notes: string | null
          public_link: string | null
          scope: Database["public"]["Enums"]["press_kit_scope"]
          storage_path: string | null
          title: string
          updated_at: string
          version: string | null
          visible_to_composer: boolean
        }
        ComputedFields: never
        Insert: {
          composer_id?: string | null
          created_at?: string
          external_url?: string | null
          id?: string
          language?: Database["public"]["Enums"]["marketing_language"]
          notes?: string | null
          public_link?: string | null
          scope?: Database["public"]["Enums"]["press_kit_scope"]
          storage_path?: string | null
          title: string
          updated_at?: string
          version?: string | null
          visible_to_composer?: boolean
        }
        Update: {
          composer_id?: string | null
          created_at?: string
          external_url?: string | null
          id?: string
          language?: Database["public"]["Enums"]["marketing_language"]
          notes?: string | null
          public_link?: string | null
          scope?: Database["public"]["Enums"]["press_kit_scope"]
          storage_path?: string | null
          title?: string
          updated_at?: string
          version?: string | null
          visible_to_composer?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "press_kits_composer_id_fkey"
            columns: ["composer_id"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
        ]
      }
      producciones_espanolas: {
        Row: {
          backdrop_path: string | null
          box_office: number | null
          budget: number | null
          composer: string | null
          countries: string[]
          created_at: string
          director_orquesta: string | null
          directors: string[]
          estado_prospeccion: Database["public"]["Enums"]["prospeccion_estado"]
          genres: string[]
          ic_ficha_descartada: boolean
          ic_participo: boolean
          ic_personas: string[]
          id: string
          last_synced_at: string | null
          media_type: string
          mezclador: string | null
          music_supervisor: string | null
          notas: string | null
          oportunidad_vinculada: string | null
          origen: string
          orquesta: string | null
          orquestador: string | null
          platform: string | null
          poster_path: string | null
          produccion_ic_vinculada: string | null
          production_companies: string[]
          release_date: string | null
          representados_vinculados: string[]
          runtime: number | null
          synopsis: string | null
          title: string
          title_es: string | null
          title_original: string | null
          tmdb_id: number | null
          tmdb_status: string | null
          tmdb_url: string | null
          updated_at: string
          year: number | null
        }
        ComputedFields: never
        Insert: {
          backdrop_path?: string | null
          box_office?: number | null
          budget?: number | null
          composer?: string | null
          countries?: string[]
          created_at?: string
          director_orquesta?: string | null
          directors?: string[]
          estado_prospeccion?: Database["public"]["Enums"]["prospeccion_estado"]
          genres?: string[]
          ic_ficha_descartada?: boolean
          ic_participo?: boolean
          ic_personas?: string[]
          id?: string
          last_synced_at?: string | null
          media_type?: string
          mezclador?: string | null
          music_supervisor?: string | null
          notas?: string | null
          oportunidad_vinculada?: string | null
          origen?: string
          orquesta?: string | null
          orquestador?: string | null
          platform?: string | null
          poster_path?: string | null
          produccion_ic_vinculada?: string | null
          production_companies?: string[]
          release_date?: string | null
          representados_vinculados?: string[]
          runtime?: number | null
          synopsis?: string | null
          title: string
          title_es?: string | null
          title_original?: string | null
          tmdb_id?: number | null
          tmdb_status?: string | null
          tmdb_url?: string | null
          updated_at?: string
          year?: number | null
        }
        Update: {
          backdrop_path?: string | null
          box_office?: number | null
          budget?: number | null
          composer?: string | null
          countries?: string[]
          created_at?: string
          director_orquesta?: string | null
          directors?: string[]
          estado_prospeccion?: Database["public"]["Enums"]["prospeccion_estado"]
          genres?: string[]
          ic_ficha_descartada?: boolean
          ic_participo?: boolean
          ic_personas?: string[]
          id?: string
          last_synced_at?: string | null
          media_type?: string
          mezclador?: string | null
          music_supervisor?: string | null
          notas?: string | null
          oportunidad_vinculada?: string | null
          origen?: string
          orquesta?: string | null
          orquestador?: string | null
          platform?: string | null
          poster_path?: string | null
          produccion_ic_vinculada?: string | null
          production_companies?: string[]
          release_date?: string | null
          representados_vinculados?: string[]
          runtime?: number | null
          synopsis?: string | null
          title?: string
          title_es?: string | null
          title_original?: string | null
          tmdb_id?: number | null
          tmdb_status?: string | null
          tmdb_url?: string | null
          updated_at?: string
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "producciones_espanolas_oportunidad_vinculada_fkey"
            columns: ["oportunidad_vinculada"]
            isOneToOne: false
            referencedRelation: "opportunities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "producciones_espanolas_produccion_ic_vinculada_fkey"
            columns: ["produccion_ic_vinculada"]
            isOneToOne: false
            referencedRelation: "productions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "producciones_espanolas_produccion_ic_vinculada_fkey"
            columns: ["produccion_ic_vinculada"]
            isOneToOne: false
            referencedRelation: "productions_roster_view"
            referencedColumns: ["id"]
          },
        ]
      }
      production_assignments: {
        Row: {
          composer_id: string | null
          created_at: string
          end_date: string | null
          external_name: string | null
          id: string
          note: string | null
          partner_company_id: string | null
          person_id: string | null
          production_id: string
          role_in_project: string | null
          start_date: string | null
        }
        ComputedFields: never
        Insert: {
          composer_id?: string | null
          created_at?: string
          end_date?: string | null
          external_name?: string | null
          id?: string
          note?: string | null
          partner_company_id?: string | null
          person_id?: string | null
          production_id: string
          role_in_project?: string | null
          start_date?: string | null
        }
        Update: {
          composer_id?: string | null
          created_at?: string
          end_date?: string | null
          external_name?: string | null
          id?: string
          note?: string | null
          partner_company_id?: string | null
          person_id?: string | null
          production_id?: string
          role_in_project?: string | null
          start_date?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "production_assignments_composer_id_fkey"
            columns: ["composer_id"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_assignments_partner_company_id_fkey"
            columns: ["partner_company_id"]
            isOneToOne: false
            referencedRelation: "production_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_assignments_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "ic_team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_assignments_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_assignments_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_assignments_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions_roster_view"
            referencedColumns: ["id"]
          },
        ]
      }
      production_billing_sprints: {
        Row: {
          amount: number | null
          client_name: string | null
          commission_pct: number | null
          concept: string | null
          contract_id: string | null
          created_at: string
          due_date: string | null
          holded_invoice_ref: string | null
          holded_url: string | null
          id: string
          invoiced_date: string | null
          is_manual: boolean
          kind: Database["public"]["Enums"]["billing_sprint_kind"]
          label: string | null
          last_edited_at: string | null
          last_edited_by: string | null
          manual_fields: string[]
          notes: string | null
          paid_date: string | null
          planned_invoice_date: string | null
          production_id: string
          representative_amount: number | null
          representative_due_date: string | null
          source_snapshot: NonNullable<Json>
          sprint_number: number
          status: Database["public"]["Enums"]["billing_sprint_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          client_name?: string | null
          commission_pct?: number | null
          concept?: string | null
          contract_id?: string | null
          created_at?: string
          due_date?: string | null
          holded_invoice_ref?: string | null
          holded_url?: string | null
          id?: string
          invoiced_date?: string | null
          is_manual?: boolean
          kind: Database["public"]["Enums"]["billing_sprint_kind"]
          label?: string | null
          last_edited_at?: string | null
          last_edited_by?: string | null
          manual_fields?: string[]
          notes?: string | null
          paid_date?: string | null
          planned_invoice_date?: string | null
          production_id: string
          representative_amount?: number | null
          representative_due_date?: string | null
          source_snapshot?: NonNullable<Json>
          sprint_number: number
          status?: Database["public"]["Enums"]["billing_sprint_status"]
          updated_at?: string
        }
        Update: {
          amount?: number | null
          client_name?: string | null
          commission_pct?: number | null
          concept?: string | null
          contract_id?: string | null
          created_at?: string
          due_date?: string | null
          holded_invoice_ref?: string | null
          holded_url?: string | null
          id?: string
          invoiced_date?: string | null
          is_manual?: boolean
          kind?: Database["public"]["Enums"]["billing_sprint_kind"]
          label?: string | null
          last_edited_at?: string | null
          last_edited_by?: string | null
          manual_fields?: string[]
          notes?: string | null
          paid_date?: string | null
          planned_invoice_date?: string | null
          production_id?: string
          representative_amount?: number | null
          representative_due_date?: string | null
          source_snapshot?: NonNullable<Json>
          sprint_number?: number
          status?: Database["public"]["Enums"]["billing_sprint_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "production_billing_sprints_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_billing_sprints_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_billing_sprints_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions_roster_view"
            referencedColumns: ["id"]
          },
        ]
      }
      production_change_log: {
        Row: {
          also_applied_to: string | null
          changed_at: string
          changed_by: string | null
          changed_by_initials: string | null
          field: string
          id: string
          new_value: string | null
          old_value: string | null
          phase_id: string | null
          production_id: string
          reason: string
          subject: string
        }
        ComputedFields: never
        Insert: {
          also_applied_to?: string | null
          changed_at?: string
          changed_by?: string | null
          changed_by_initials?: string | null
          field: string
          id?: string
          new_value?: string | null
          old_value?: string | null
          phase_id?: string | null
          production_id: string
          reason: string
          subject: string
        }
        Update: {
          also_applied_to?: string | null
          changed_at?: string
          changed_by?: string | null
          changed_by_initials?: string | null
          field?: string
          id?: string
          new_value?: string | null
          old_value?: string | null
          phase_id?: string | null
          production_id?: string
          reason?: string
          subject?: string
        }
        Relationships: [
          {
            foreignKeyName: "production_change_log_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_change_log_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions_roster_view"
            referencedColumns: ["id"]
          },
        ]
      }
      production_closures: {
        Row: {
          carpeta_drive_url: string | null
          contrato_id: string | null
          contrato_ok: boolean
          created_at: string
          cue_sheet_enviada_a: string | null
          cue_sheet_fecha_envio: string | null
          cue_sheet_ok: boolean
          cue_sheet_storage_path: string | null
          cue_sheet_temas: NonNullable<Json>
          deal_memo_id: string | null
          deal_memo_ok: boolean
          derechos_concedidos: string | null
          documento_cierre_id: string | null
          documento_cierre_ok: boolean
          entregables_descripcion: string | null
          entregables_fecha: string | null
          entregables_ok: boolean
          honorarios_finales: number | null
          notas_internas: string | null
          presupuesto_documento_id: string | null
          presupuesto_ok: boolean
          production_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          carpeta_drive_url?: string | null
          contrato_id?: string | null
          contrato_ok?: boolean
          created_at?: string
          cue_sheet_enviada_a?: string | null
          cue_sheet_fecha_envio?: string | null
          cue_sheet_ok?: boolean
          cue_sheet_storage_path?: string | null
          cue_sheet_temas?: NonNullable<Json>
          deal_memo_id?: string | null
          deal_memo_ok?: boolean
          derechos_concedidos?: string | null
          documento_cierre_id?: string | null
          documento_cierre_ok?: boolean
          entregables_descripcion?: string | null
          entregables_fecha?: string | null
          entregables_ok?: boolean
          honorarios_finales?: number | null
          notas_internas?: string | null
          presupuesto_documento_id?: string | null
          presupuesto_ok?: boolean
          production_id: string
          updated_at?: string
        }
        Update: {
          carpeta_drive_url?: string | null
          contrato_id?: string | null
          contrato_ok?: boolean
          created_at?: string
          cue_sheet_enviada_a?: string | null
          cue_sheet_fecha_envio?: string | null
          cue_sheet_ok?: boolean
          cue_sheet_storage_path?: string | null
          cue_sheet_temas?: NonNullable<Json>
          deal_memo_id?: string | null
          deal_memo_ok?: boolean
          derechos_concedidos?: string | null
          documento_cierre_id?: string | null
          documento_cierre_ok?: boolean
          entregables_descripcion?: string | null
          entregables_fecha?: string | null
          entregables_ok?: boolean
          honorarios_finales?: number | null
          notas_internas?: string | null
          presupuesto_documento_id?: string | null
          presupuesto_ok?: boolean
          production_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "production_closures_contrato_id_fkey"
            columns: ["contrato_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_closures_deal_memo_id_fkey"
            columns: ["deal_memo_id"]
            isOneToOne: false
            referencedRelation: "deal_memos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_closures_documento_cierre_id_fkey"
            columns: ["documento_cierre_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_closures_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: true
            referencedRelation: "productions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_closures_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: true
            referencedRelation: "productions_roster_view"
            referencedColumns: ["id"]
          },
        ]
      }
      production_companies: {
        Row: {
          address: string | null
          area_managers: string | null
          cif: string | null
          city: string | null
          contact_name: string | null
          contract_notes: string | null
          country: string | null
          created_at: string
          deprecated_at: string | null
          email: string | null
          id: string
          legal_name: string | null
          name: string
          notes: string | null
          phone: string | null
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          area_managers?: string | null
          cif?: string | null
          city?: string | null
          contact_name?: string | null
          contract_notes?: string | null
          country?: string | null
          created_at?: string
          deprecated_at?: string | null
          email?: string | null
          id?: string
          legal_name?: string | null
          name: string
          notes?: string | null
          phone?: string | null
          updated_at?: string
          website?: string | null
        }
        Update: {
          address?: string | null
          area_managers?: string | null
          cif?: string | null
          city?: string | null
          contact_name?: string | null
          contract_notes?: string | null
          country?: string | null
          created_at?: string
          deprecated_at?: string | null
          email?: string | null
          id?: string
          legal_name?: string | null
          name?: string
          notes?: string | null
          phone?: string | null
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
      production_directors: {
        Row: {
          created_at: string
          director_id: string
          id: string
          is_primary: boolean
          production_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          director_id: string
          id?: string
          is_primary?: boolean
          production_id: string
        }
        Update: {
          created_at?: string
          director_id?: string
          id?: string
          is_primary?: boolean
          production_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "production_directors_director_id_fkey"
            columns: ["director_id"]
            isOneToOne: false
            referencedRelation: "directors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_directors_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_directors_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions_roster_view"
            referencedColumns: ["id"]
          },
        ]
      }
      production_documents: {
        Row: {
          created_at: string
          id: string
          kind: string | null
          notes: string | null
          position: number
          production_id: string
          storage_path: string | null
          title: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          kind?: string | null
          notes?: string | null
          position?: number
          production_id: string
          storage_path?: string | null
          title: string
          url?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          kind?: string | null
          notes?: string | null
          position?: number
          production_id?: string
          storage_path?: string | null
          title?: string
          url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "production_documents_production_fk"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_documents_production_fk"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions_roster_view"
            referencedColumns: ["id"]
          },
        ]
      }
      production_expenses: {
        Row: {
          amount: number
          budget_amount: number | null
          composer_id: string | null
          concepto: string
          created_at: string
          description: string | null
          expense_date: string | null
          id: string
          production_id: string
          provider_name: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          budget_amount?: number | null
          composer_id?: string | null
          concepto: string
          created_at?: string
          description?: string | null
          expense_date?: string | null
          id?: string
          production_id: string
          provider_name?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          budget_amount?: number | null
          composer_id?: string | null
          concepto?: string
          created_at?: string
          description?: string | null
          expense_date?: string | null
          id?: string
          production_id?: string
          provider_name?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "production_expenses_composer_id_fkey"
            columns: ["composer_id"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_expenses_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_expenses_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions_roster_view"
            referencedColumns: ["id"]
          },
        ]
      }
      production_finance_lines: {
        Row: {
          amount_final: number | null
          amount_initial: number | null
          composer_id: string | null
          concept: string
          counterparty_id: string | null
          counterparty_name: string | null
          counterparty_type: string | null
          created_at: string
          id: string
          invoice_issued: boolean
          invoice_settled: boolean
          is_sale_price: boolean
          kind: string
          legacy_expense_id: string | null
          notes: string | null
          paid_by_agency: boolean
          period: string | null
          position: number
          production_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_final?: number | null
          amount_initial?: number | null
          composer_id?: string | null
          concept?: string
          counterparty_id?: string | null
          counterparty_name?: string | null
          counterparty_type?: string | null
          created_at?: string
          id?: string
          invoice_issued?: boolean
          invoice_settled?: boolean
          is_sale_price?: boolean
          kind: string
          legacy_expense_id?: string | null
          notes?: string | null
          paid_by_agency?: boolean
          period?: string | null
          position?: number
          production_id: string
          updated_at?: string
        }
        Update: {
          amount_final?: number | null
          amount_initial?: number | null
          composer_id?: string | null
          concept?: string
          counterparty_id?: string | null
          counterparty_name?: string | null
          counterparty_type?: string | null
          created_at?: string
          id?: string
          invoice_issued?: boolean
          invoice_settled?: boolean
          is_sale_price?: boolean
          kind?: string
          legacy_expense_id?: string | null
          notes?: string | null
          paid_by_agency?: boolean
          period?: string | null
          position?: number
          production_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "production_finance_lines_composer_id_fkey"
            columns: ["composer_id"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_finance_lines_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_finance_lines_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions_roster_view"
            referencedColumns: ["id"]
          },
        ]
      }
      production_partner_companies: {
        Row: {
          company_id: string
          created_at: string
          id: string
          is_primary: boolean
          production_id: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          id?: string
          is_primary?: boolean
          production_id: string
        }
        Update: {
          company_id?: string
          created_at?: string
          id?: string
          is_primary?: boolean
          production_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "production_partner_companies_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "production_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_partner_companies_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_partner_companies_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions_roster_view"
            referencedColumns: ["id"]
          },
        ]
      }
      production_phases: {
        Row: {
          catalog_id: string | null
          created_at: string
          detail: string | null
          end_date: string | null
          id: string
          is_milestone: boolean
          is_premiere: boolean
          name: string
          notes: string | null
          owner: string
          people: string | null
          place: string | null
          position: number
          production_id: string
          start_date: string | null
          status: string
          template_key: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          catalog_id?: string | null
          created_at?: string
          detail?: string | null
          end_date?: string | null
          id?: string
          is_milestone?: boolean
          is_premiere?: boolean
          name: string
          notes?: string | null
          owner?: string
          people?: string | null
          place?: string | null
          position?: number
          production_id: string
          start_date?: string | null
          status?: string
          template_key?: string | null
          updated_at?: string
        }
        Update: {
          catalog_id?: string | null
          created_at?: string
          detail?: string | null
          end_date?: string | null
          id?: string
          is_milestone?: boolean
          is_premiere?: boolean
          name?: string
          notes?: string | null
          owner?: string
          people?: string | null
          place?: string | null
          position?: number
          production_id?: string
          start_date?: string | null
          status?: string
          template_key?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "production_phases_catalog_id_fkey"
            columns: ["catalog_id"]
            isOneToOne: false
            referencedRelation: "phase_catalog"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_phases_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_phases_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions_roster_view"
            referencedColumns: ["id"]
          },
        ]
      }
      productions: {
        Row: {
          actual_delivery_date: string | null
          award_date: string | null
          color: string | null
          commission_basis: string | null
          composer_id: string | null
          contract_id: string | null
          country: string | null
          created_at: string
          delivery_date: string | null
          delivery_delay_reason: string | null
          director: string | null
          director_id: string | null
          external_composer: string | null
          fee_amount: number | null
          gantt_color: string | null
          ic_commission: number | null
          ic_commission_pct: number | null
          ic_fee_fixed_final: number | null
          ic_fee_fixed_initial: number | null
          ic_fee_invoiced: boolean
          ic_fee_mode: string
          ic_fee_paid: boolean
          ic_fee_pct_initial: number | null
          id: string
          imdb_url: string | null
          is_historical: boolean
          kind: string | null
          music_supervisor_name: string | null
          music_supervisor_person_id: string | null
          negotiator_person_id: string | null
          nomination_date: string | null
          notes: string | null
          original_language: string | null
          other_responsibles: string | null
          partner: string | null
          partner_company_id: string | null
          platform: string | null
          platform_id: string | null
          postproduction_supervisor_name: string | null
          postproduction_supervisor_person_id: string | null
          premiere_date: string | null
          production_company: string | null
          production_director_name: string | null
          production_director_person_id: string | null
          project_type: Database["public"]["Enums"]["production_kind"] | null
          project_type_note: string | null
          referido_por_composer_id: string | null
          sibling_group_id: string | null
          source_opportunity_id: string | null
          spanish_film_id: string | null
          start_date: string | null
          status: Database["public"]["Enums"]["production_status"] | null
          title: string
          updated_at: string
          year: number | null
        }
        ComputedFields: never
        Insert: {
          actual_delivery_date?: string | null
          award_date?: string | null
          color?: string | null
          commission_basis?: string | null
          composer_id?: string | null
          contract_id?: string | null
          country?: string | null
          created_at?: string
          delivery_date?: string | null
          delivery_delay_reason?: string | null
          director?: string | null
          director_id?: string | null
          external_composer?: string | null
          fee_amount?: number | null
          gantt_color?: string | null
          ic_commission?: number | null
          ic_commission_pct?: number | null
          ic_fee_fixed_final?: number | null
          ic_fee_fixed_initial?: number | null
          ic_fee_invoiced?: boolean
          ic_fee_mode?: string
          ic_fee_paid?: boolean
          ic_fee_pct_initial?: number | null
          id?: string
          imdb_url?: string | null
          is_historical?: boolean
          kind?: string | null
          music_supervisor_name?: string | null
          music_supervisor_person_id?: string | null
          negotiator_person_id?: string | null
          nomination_date?: string | null
          notes?: string | null
          original_language?: string | null
          other_responsibles?: string | null
          partner?: string | null
          partner_company_id?: string | null
          platform?: string | null
          platform_id?: string | null
          postproduction_supervisor_name?: string | null
          postproduction_supervisor_person_id?: string | null
          premiere_date?: string | null
          production_company?: string | null
          production_director_name?: string | null
          production_director_person_id?: string | null
          project_type?: Database["public"]["Enums"]["production_kind"] | null
          project_type_note?: string | null
          referido_por_composer_id?: string | null
          sibling_group_id?: string | null
          source_opportunity_id?: string | null
          spanish_film_id?: string | null
          start_date?: string | null
          status?: Database["public"]["Enums"]["production_status"] | null
          title: string
          updated_at?: string
          year?: number | null
        }
        Update: {
          actual_delivery_date?: string | null
          award_date?: string | null
          color?: string | null
          commission_basis?: string | null
          composer_id?: string | null
          contract_id?: string | null
          country?: string | null
          created_at?: string
          delivery_date?: string | null
          delivery_delay_reason?: string | null
          director?: string | null
          director_id?: string | null
          external_composer?: string | null
          fee_amount?: number | null
          gantt_color?: string | null
          ic_commission?: number | null
          ic_commission_pct?: number | null
          ic_fee_fixed_final?: number | null
          ic_fee_fixed_initial?: number | null
          ic_fee_invoiced?: boolean
          ic_fee_mode?: string
          ic_fee_paid?: boolean
          ic_fee_pct_initial?: number | null
          id?: string
          imdb_url?: string | null
          is_historical?: boolean
          kind?: string | null
          music_supervisor_name?: string | null
          music_supervisor_person_id?: string | null
          negotiator_person_id?: string | null
          nomination_date?: string | null
          notes?: string | null
          original_language?: string | null
          other_responsibles?: string | null
          partner?: string | null
          partner_company_id?: string | null
          platform?: string | null
          platform_id?: string | null
          postproduction_supervisor_name?: string | null
          postproduction_supervisor_person_id?: string | null
          premiere_date?: string | null
          production_company?: string | null
          production_director_name?: string | null
          production_director_person_id?: string | null
          project_type?: Database["public"]["Enums"]["production_kind"] | null
          project_type_note?: string | null
          referido_por_composer_id?: string | null
          sibling_group_id?: string | null
          source_opportunity_id?: string | null
          spanish_film_id?: string | null
          start_date?: string | null
          status?: Database["public"]["Enums"]["production_status"] | null
          title?: string
          updated_at?: string
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "productions_composer_fk"
            columns: ["composer_id"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "productions_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "productions_director_id_fkey"
            columns: ["director_id"]
            isOneToOne: false
            referencedRelation: "directors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "productions_music_supervisor_person_id_fkey"
            columns: ["music_supervisor_person_id"]
            isOneToOne: false
            referencedRelation: "ic_team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "productions_music_supervisor_person_id_fkey"
            columns: ["music_supervisor_person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "productions_negotiator_fk"
            columns: ["negotiator_person_id"]
            isOneToOne: false
            referencedRelation: "ic_team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "productions_negotiator_fk"
            columns: ["negotiator_person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "productions_partner_company_id_fkey"
            columns: ["partner_company_id"]
            isOneToOne: false
            referencedRelation: "production_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "productions_platform_id_fkey"
            columns: ["platform_id"]
            isOneToOne: false
            referencedRelation: "platforms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "productions_postproduction_supervisor_person_id_fkey"
            columns: ["postproduction_supervisor_person_id"]
            isOneToOne: false
            referencedRelation: "ic_team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "productions_postproduction_supervisor_person_id_fkey"
            columns: ["postproduction_supervisor_person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "productions_production_director_person_id_fkey"
            columns: ["production_director_person_id"]
            isOneToOne: false
            referencedRelation: "ic_team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "productions_production_director_person_id_fkey"
            columns: ["production_director_person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "productions_referido_por_composer_id_fkey"
            columns: ["referido_por_composer_id"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "productions_source_opportunity_id_fkey"
            columns: ["source_opportunity_id"]
            isOneToOne: false
            referencedRelation: "opportunities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "productions_spanish_film_id_fkey"
            columns: ["spanish_film_id"]
            isOneToOne: false
            referencedRelation: "spanish_films"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          composer_id: string | null
          created_at: string
          display_name: string | null
          id: string
          status: Database["public"]["Enums"]["profile_status"]
          theme_preference: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          composer_id?: string | null
          created_at?: string
          display_name?: string | null
          id: string
          status?: Database["public"]["Enums"]["profile_status"]
          theme_preference?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          composer_id?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          status?: Database["public"]["Enums"]["profile_status"]
          theme_preference?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      providers: {
        Row: {
          city: string | null
          composer_id: string | null
          contact_name: string | null
          country: string | null
          created_at: string
          email: string | null
          id: string
          kind: Database["public"]["Enums"]["provider_kind"]
          name: string
          notes: string | null
          phone: string | null
          rate_notes: string | null
          shared_with_ic: boolean
          tags: string[]
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          composer_id?: string | null
          contact_name?: string | null
          country?: string | null
          created_at?: string
          email?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["provider_kind"]
          name: string
          notes?: string | null
          phone?: string | null
          rate_notes?: string | null
          shared_with_ic?: boolean
          tags?: string[]
          updated_at?: string
          website?: string | null
        }
        Update: {
          city?: string | null
          composer_id?: string | null
          contact_name?: string | null
          country?: string | null
          created_at?: string
          email?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["provider_kind"]
          name?: string
          notes?: string | null
          phone?: string | null
          rate_notes?: string | null
          shared_with_ic?: boolean
          tags?: string[]
          updated_at?: string
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "providers_composer_id_fkey"
            columns: ["composer_id"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
        ]
      }
      publicaciones: {
        Row: {
          alcance: number | null
          campana_id: string | null
          canal: Database["public"]["Enums"]["publicacion_canal"]
          contenido_resumen: string | null
          creado_por: string | null
          created_at: string
          estado: Database["public"]["Enums"]["publicacion_estado"]
          fecha: string
          id: string
          proyecto_vinculado: string | null
          representado_vinculado: string | null
          tipo: Database["public"]["Enums"]["publicacion_tipo"]
          updated_at: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          alcance?: number | null
          campana_id?: string | null
          canal?: Database["public"]["Enums"]["publicacion_canal"]
          contenido_resumen?: string | null
          creado_por?: string | null
          created_at?: string
          estado?: Database["public"]["Enums"]["publicacion_estado"]
          fecha?: string
          id?: string
          proyecto_vinculado?: string | null
          representado_vinculado?: string | null
          tipo?: Database["public"]["Enums"]["publicacion_tipo"]
          updated_at?: string
          url?: string | null
        }
        Update: {
          alcance?: number | null
          campana_id?: string | null
          canal?: Database["public"]["Enums"]["publicacion_canal"]
          contenido_resumen?: string | null
          creado_por?: string | null
          created_at?: string
          estado?: Database["public"]["Enums"]["publicacion_estado"]
          fecha?: string
          id?: string
          proyecto_vinculado?: string | null
          representado_vinculado?: string | null
          tipo?: Database["public"]["Enums"]["publicacion_tipo"]
          updated_at?: string
          url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "publicaciones_campana_fk"
            columns: ["campana_id"]
            isOneToOne: false
            referencedRelation: "campanas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "publicaciones_proyecto_vinculado_fkey"
            columns: ["proyecto_vinculado"]
            isOneToOne: false
            referencedRelation: "productions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "publicaciones_proyecto_vinculado_fkey"
            columns: ["proyecto_vinculado"]
            isOneToOne: false
            referencedRelation: "productions_roster_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "publicaciones_representado_vinculado_fkey"
            columns: ["representado_vinculado"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
        ]
      }
      representado_plataformas: {
        Row: {
          estado: Database["public"]["Enums"]["platform_status"]
          fecha_ultima_actualizacion: string | null
          id: string
          nombre: Database["public"]["Enums"]["default_platform_name"]
          notas: string | null
          representado_id: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          estado?: Database["public"]["Enums"]["platform_status"]
          fecha_ultima_actualizacion?: string | null
          id?: string
          nombre: Database["public"]["Enums"]["default_platform_name"]
          notas?: string | null
          representado_id: string
          url?: string | null
        }
        Update: {
          estado?: Database["public"]["Enums"]["platform_status"]
          fecha_ultima_actualizacion?: string | null
          id?: string
          nombre?: Database["public"]["Enums"]["default_platform_name"]
          notas?: string | null
          representado_id?: string
          url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "representado_plataformas_representado_id_fkey"
            columns: ["representado_id"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
        ]
      }
      representado_plataformas_custom: {
        Row: {
          estado: Database["public"]["Enums"]["platform_status"]
          fecha_ultima_actualizacion: string | null
          id: string
          nombre_plataforma: string
          notas: string | null
          representado_id: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          estado?: Database["public"]["Enums"]["platform_status"]
          fecha_ultima_actualizacion?: string | null
          id?: string
          nombre_plataforma: string
          notas?: string | null
          representado_id: string
          url?: string | null
        }
        Update: {
          estado?: Database["public"]["Enums"]["platform_status"]
          fecha_ultima_actualizacion?: string | null
          id?: string
          nombre_plataforma?: string
          notas?: string | null
          representado_id?: string
          url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "representado_plataformas_custom_representado_id_fkey"
            columns: ["representado_id"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
        ]
      }
      roster_prospects: {
        Row: {
          ciudad: string | null
          composer_id: string | null
          created_at: string
          estado: Database["public"]["Enums"]["roster_prospect_estado"]
          fecha_decision: string | null
          fecha_primer_contacto: string
          id: string
          nombre: string
          notas: string | null
          origen: string | null
          pais: string | null
          rol: string | null
          target_account_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ciudad?: string | null
          composer_id?: string | null
          created_at?: string
          estado?: Database["public"]["Enums"]["roster_prospect_estado"]
          fecha_decision?: string | null
          fecha_primer_contacto?: string
          id?: string
          nombre: string
          notas?: string | null
          origen?: string | null
          pais?: string | null
          rol?: string | null
          target_account_id?: string | null
          updated_at?: string
        }
        Update: {
          ciudad?: string | null
          composer_id?: string | null
          created_at?: string
          estado?: Database["public"]["Enums"]["roster_prospect_estado"]
          fecha_decision?: string | null
          fecha_primer_contacto?: string
          id?: string
          nombre?: string
          notas?: string | null
          origen?: string | null
          pais?: string | null
          rol?: string | null
          target_account_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "roster_prospects_composer_id_fkey"
            columns: ["composer_id"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "roster_prospects_target_account_id_fkey"
            columns: ["target_account_id"]
            isOneToOne: false
            referencedRelation: "target_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      sales_document_composition_items: {
        Row: {
          composition_id: string
          created_at: string
          editability: string
          id: string
          position: number
          selected_parts: number[]
          selection_kind: string
          source_deck_id: string | null
          source_file_id: string | null
          source_file_name: string
          source_format: string
          source_storage_path: string
        }
        ComputedFields: never
        Insert: {
          composition_id: string
          created_at?: string
          editability?: string
          id?: string
          position?: number
          selected_parts?: number[]
          selection_kind?: string
          source_deck_id?: string | null
          source_file_id?: string | null
          source_file_name: string
          source_format: string
          source_storage_path: string
        }
        Update: {
          composition_id?: string
          created_at?: string
          editability?: string
          id?: string
          position?: number
          selected_parts?: number[]
          selection_kind?: string
          source_deck_id?: string | null
          source_file_id?: string | null
          source_file_name?: string
          source_format?: string
          source_storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "sales_document_composition_items_composition_id_fkey"
            columns: ["composition_id"]
            isOneToOne: false
            referencedRelation: "sales_document_compositions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_document_composition_items_source_deck_id_fkey"
            columns: ["source_deck_id"]
            isOneToOne: false
            referencedRelation: "marketing_decks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_document_composition_items_source_file_id_fkey"
            columns: ["source_file_id"]
            isOneToOne: false
            referencedRelation: "marketing_deck_files"
            referencedColumns: ["id"]
          },
        ]
      }
      sales_document_compositions: {
        Row: {
          created_at: string
          created_by: string | null
          error_message: string | null
          id: string
          language: Database["public"]["Enums"]["marketing_language"]
          notes: string | null
          purpose: Database["public"]["Enums"]["deck_purpose"]
          status: string
          tags: string[]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          error_message?: string | null
          id?: string
          language?: Database["public"]["Enums"]["marketing_language"]
          notes?: string | null
          purpose?: Database["public"]["Enums"]["deck_purpose"]
          status?: string
          tags?: string[]
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          error_message?: string | null
          id?: string
          language?: Database["public"]["Enums"]["marketing_language"]
          notes?: string | null
          purpose?: Database["public"]["Enums"]["deck_purpose"]
          status?: string
          tags?: string[]
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      sales_document_outputs: {
        Row: {
          composition_id: string
          created_at: string
          file_name: string
          format: string
          generated_by: string | null
          id: string
          mime_type: string | null
          size_bytes: number | null
          storage_path: string
        }
        ComputedFields: never
        Insert: {
          composition_id: string
          created_at?: string
          file_name: string
          format: string
          generated_by?: string | null
          id?: string
          mime_type?: string | null
          size_bytes?: number | null
          storage_path: string
        }
        Update: {
          composition_id?: string
          created_at?: string
          file_name?: string
          format?: string
          generated_by?: string | null
          id?: string
          mime_type?: string | null
          size_bytes?: number | null
          storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "sales_document_outputs_composition_id_fkey"
            columns: ["composition_id"]
            isOneToOne: false
            referencedRelation: "sales_document_compositions"
            referencedColumns: ["id"]
          },
        ]
      }
      social_campaigns: {
        Row: {
          composer_id: string | null
          created_at: string
          end_date: string | null
          id: string
          name: string
          notes: string | null
          objective: string | null
          production_id: string | null
          start_date: string | null
          target_engagement: number | null
          target_leads: number | null
          target_reach: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          composer_id?: string | null
          created_at?: string
          end_date?: string | null
          id?: string
          name: string
          notes?: string | null
          objective?: string | null
          production_id?: string | null
          start_date?: string | null
          target_engagement?: number | null
          target_leads?: number | null
          target_reach?: number | null
          updated_at?: string
        }
        Update: {
          composer_id?: string | null
          created_at?: string
          end_date?: string | null
          id?: string
          name?: string
          notes?: string | null
          objective?: string | null
          production_id?: string | null
          start_date?: string | null
          target_engagement?: number | null
          target_leads?: number | null
          target_reach?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "social_campaigns_composer_id_fkey"
            columns: ["composer_id"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "social_campaigns_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "social_campaigns_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions_roster_view"
            referencedColumns: ["id"]
          },
        ]
      }
      social_copy_templates: {
        Row: {
          body_md: string | null
          channel: Database["public"]["Enums"]["social_channel"] | null
          created_at: string
          id: string
          language: string
          notes: string | null
          occasion: string | null
          title: string
          updated_at: string
          variables: string[]
        }
        ComputedFields: never
        Insert: {
          body_md?: string | null
          channel?: Database["public"]["Enums"]["social_channel"] | null
          created_at?: string
          id?: string
          language?: string
          notes?: string | null
          occasion?: string | null
          title: string
          updated_at?: string
          variables?: string[]
        }
        Update: {
          body_md?: string | null
          channel?: Database["public"]["Enums"]["social_channel"] | null
          created_at?: string
          id?: string
          language?: string
          notes?: string | null
          occasion?: string | null
          title?: string
          updated_at?: string
          variables?: string[]
        }
        Relationships: []
      }
      social_hashtag_sets: {
        Row: {
          channel: Database["public"]["Enums"]["social_channel"] | null
          created_at: string
          genre_id: string | null
          hashtags: string[]
          id: string
          name: string
          notes: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          channel?: Database["public"]["Enums"]["social_channel"] | null
          created_at?: string
          genre_id?: string | null
          hashtags?: string[]
          id?: string
          name: string
          notes?: string | null
          updated_at?: string
        }
        Update: {
          channel?: Database["public"]["Enums"]["social_channel"] | null
          created_at?: string
          genre_id?: string | null
          hashtags?: string[]
          id?: string
          name?: string
          notes?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "social_hashtag_sets_genre_id_fkey"
            columns: ["genre_id"]
            isOneToOne: false
            referencedRelation: "av_genres"
            referencedColumns: ["id"]
          },
        ]
      }
      social_post_assets: {
        Row: {
          alt_text: string | null
          caption: string | null
          created_at: string
          external_url: string | null
          id: string
          kind: Database["public"]["Enums"]["social_asset_kind"]
          position: number
          post_id: string
          storage_path: string | null
        }
        ComputedFields: never
        Insert: {
          alt_text?: string | null
          caption?: string | null
          created_at?: string
          external_url?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["social_asset_kind"]
          position?: number
          post_id: string
          storage_path?: string | null
        }
        Update: {
          alt_text?: string | null
          caption?: string | null
          created_at?: string
          external_url?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["social_asset_kind"]
          position?: number
          post_id?: string
          storage_path?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "social_post_assets_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "social_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      social_post_metrics: {
        Row: {
          clicks: number | null
          comments: number | null
          id: string
          impressions: number | null
          likes: number | null
          measured_at: string
          notes: string | null
          post_id: string
          reach: number | null
          saves: number | null
          shares: number | null
          video_views: number | null
        }
        ComputedFields: never
        Insert: {
          clicks?: number | null
          comments?: number | null
          id?: string
          impressions?: number | null
          likes?: number | null
          measured_at?: string
          notes?: string | null
          post_id: string
          reach?: number | null
          saves?: number | null
          shares?: number | null
          video_views?: number | null
        }
        Update: {
          clicks?: number | null
          comments?: number | null
          id?: string
          impressions?: number | null
          likes?: number | null
          measured_at?: string
          notes?: string | null
          post_id?: string
          reach?: number | null
          saves?: number | null
          shares?: number | null
          video_views?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "social_post_metrics_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: true
            referencedRelation: "social_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      social_posts: {
        Row: {
          brief: string | null
          campaign_id: string | null
          channel: Database["public"]["Enums"]["social_channel"]
          composer_id: string | null
          copy_ca: string | null
          copy_en: string | null
          copy_es: string | null
          created_at: string
          cta_label: string | null
          cta_url: string | null
          format: Database["public"]["Enums"]["social_format"]
          hashtags: string[]
          id: string
          notes: string | null
          owner_person_id: string | null
          parent_post_id: string | null
          production_id: string | null
          published_at: string | null
          published_url: string | null
          scheduled_for: string | null
          status: Database["public"]["Enums"]["social_post_status"]
          title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          brief?: string | null
          campaign_id?: string | null
          channel: Database["public"]["Enums"]["social_channel"]
          composer_id?: string | null
          copy_ca?: string | null
          copy_en?: string | null
          copy_es?: string | null
          created_at?: string
          cta_label?: string | null
          cta_url?: string | null
          format?: Database["public"]["Enums"]["social_format"]
          hashtags?: string[]
          id?: string
          notes?: string | null
          owner_person_id?: string | null
          parent_post_id?: string | null
          production_id?: string | null
          published_at?: string | null
          published_url?: string | null
          scheduled_for?: string | null
          status?: Database["public"]["Enums"]["social_post_status"]
          title?: string | null
          updated_at?: string
        }
        Update: {
          brief?: string | null
          campaign_id?: string | null
          channel?: Database["public"]["Enums"]["social_channel"]
          composer_id?: string | null
          copy_ca?: string | null
          copy_en?: string | null
          copy_es?: string | null
          created_at?: string
          cta_label?: string | null
          cta_url?: string | null
          format?: Database["public"]["Enums"]["social_format"]
          hashtags?: string[]
          id?: string
          notes?: string | null
          owner_person_id?: string | null
          parent_post_id?: string | null
          production_id?: string | null
          published_at?: string | null
          published_url?: string | null
          scheduled_for?: string | null
          status?: Database["public"]["Enums"]["social_post_status"]
          title?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "social_posts_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "social_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "social_posts_composer_id_fkey"
            columns: ["composer_id"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "social_posts_owner_person_id_fkey"
            columns: ["owner_person_id"]
            isOneToOne: false
            referencedRelation: "ic_team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "social_posts_owner_person_id_fkey"
            columns: ["owner_person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "social_posts_parent_post_id_fkey"
            columns: ["parent_post_id"]
            isOneToOne: false
            referencedRelation: "social_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "social_posts_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "social_posts_production_id_fkey"
            columns: ["production_id"]
            isOneToOne: false
            referencedRelation: "productions_roster_view"
            referencedColumns: ["id"]
          },
        ]
      }
      spanish_films: {
        Row: {
          box_office_eur: number | null
          completeness: number
          composer: string | null
          composer_person_id: string | null
          created_at: string
          director_ids: string[]
          directors: string[]
          id: string
          last_synced_at: string | null
          music_supervisor: string | null
          music_supervisor_person_id: string | null
          needs_review: boolean
          original_title: string | null
          overview: string | null
          platform: string | null
          poster_path: string | null
          production_companies: string[]
          production_company_ids: string[]
          release_date: string | null
          review_reason: string | null
          title: string
          title_es: string | null
          tmdb_id: number | null
          updated_at: string
          year: number | null
        }
        ComputedFields: never
        Insert: {
          box_office_eur?: number | null
          completeness?: number
          composer?: string | null
          composer_person_id?: string | null
          created_at?: string
          director_ids?: string[]
          directors?: string[]
          id?: string
          last_synced_at?: string | null
          music_supervisor?: string | null
          music_supervisor_person_id?: string | null
          needs_review?: boolean
          original_title?: string | null
          overview?: string | null
          platform?: string | null
          poster_path?: string | null
          production_companies?: string[]
          production_company_ids?: string[]
          release_date?: string | null
          review_reason?: string | null
          title: string
          title_es?: string | null
          tmdb_id?: number | null
          updated_at?: string
          year?: number | null
        }
        Update: {
          box_office_eur?: number | null
          completeness?: number
          composer?: string | null
          composer_person_id?: string | null
          created_at?: string
          director_ids?: string[]
          directors?: string[]
          id?: string
          last_synced_at?: string | null
          music_supervisor?: string | null
          music_supervisor_person_id?: string | null
          needs_review?: boolean
          original_title?: string | null
          overview?: string | null
          platform?: string | null
          poster_path?: string | null
          production_companies?: string[]
          production_company_ids?: string[]
          release_date?: string | null
          review_reason?: string | null
          title?: string
          title_es?: string | null
          tmdb_id?: number | null
          updated_at?: string
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "spanish_films_composer_person_id_fkey"
            columns: ["composer_person_id"]
            isOneToOne: false
            referencedRelation: "ic_team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "spanish_films_composer_person_id_fkey"
            columns: ["composer_person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "spanish_films_music_supervisor_person_id_fkey"
            columns: ["music_supervisor_person_id"]
            isOneToOne: false
            referencedRelation: "ic_team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "spanish_films_music_supervisor_person_id_fkey"
            columns: ["music_supervisor_person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
        ]
      }
      subv_capturas: {
        Row: {
          conector: string | null
          created_at: string
          duracion_ms: number | null
          fuente_id: string | null
          id: string
          mensaje: string | null
          nuevas: number
          ok: boolean
          repetidas: number
        }
        ComputedFields: never
        Insert: {
          conector?: string | null
          created_at?: string
          duracion_ms?: number | null
          fuente_id?: string | null
          id?: string
          mensaje?: string | null
          nuevas?: number
          ok?: boolean
          repetidas?: number
        }
        Update: {
          conector?: string | null
          created_at?: string
          duracion_ms?: number | null
          fuente_id?: string | null
          id?: string
          mensaje?: string | null
          nuevas?: number
          ok?: boolean
          repetidas?: number
        }
        Relationships: [
          {
            foreignKeyName: "subv_capturas_fuente_id_fkey"
            columns: ["fuente_id"]
            isOneToOne: false
            referencedRelation: "subv_fuentes"
            referencedColumns: ["id"]
          },
        ]
      }
      subv_expediente_documentos: {
        Row: {
          archivo_path: string | null
          created_at: string
          expediente_id: string
          id: string
          nombre: string
          subido_por: string | null
          tipo: string | null
        }
        ComputedFields: never
        Insert: {
          archivo_path?: string | null
          created_at?: string
          expediente_id: string
          id?: string
          nombre: string
          subido_por?: string | null
          tipo?: string | null
        }
        Update: {
          archivo_path?: string | null
          created_at?: string
          expediente_id?: string
          id?: string
          nombre?: string
          subido_por?: string | null
          tipo?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "subv_expediente_documentos_expediente_id_fkey"
            columns: ["expediente_id"]
            isOneToOne: false
            referencedRelation: "subv_expedientes"
            referencedColumns: ["id"]
          },
        ]
      }
      subv_expedientes: {
        Row: {
          convocatoria_url: string | null
          created_at: string
          created_by: string | null
          documentacion_pendiente: string | null
          empresa: string | null
          estado: string
          fecha_limite: string | null
          fecha_presentacion: string | null
          fecha_resolucion: string | null
          id: string
          importe_concedido: number | null
          importe_solicitado: number | null
          notas: string | null
          oportunidad_id: string | null
          organismo: string | null
          requisitos: string | null
          responsable_id: string | null
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          convocatoria_url?: string | null
          created_at?: string
          created_by?: string | null
          documentacion_pendiente?: string | null
          empresa?: string | null
          estado?: string
          fecha_limite?: string | null
          fecha_presentacion?: string | null
          fecha_resolucion?: string | null
          id?: string
          importe_concedido?: number | null
          importe_solicitado?: number | null
          notas?: string | null
          oportunidad_id?: string | null
          organismo?: string | null
          requisitos?: string | null
          responsable_id?: string | null
          titulo: string
          updated_at?: string
        }
        Update: {
          convocatoria_url?: string | null
          created_at?: string
          created_by?: string | null
          documentacion_pendiente?: string | null
          empresa?: string | null
          estado?: string
          fecha_limite?: string | null
          fecha_presentacion?: string | null
          fecha_resolucion?: string | null
          id?: string
          importe_concedido?: number | null
          importe_solicitado?: number | null
          notas?: string | null
          oportunidad_id?: string | null
          organismo?: string | null
          requisitos?: string | null
          responsable_id?: string | null
          titulo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "subv_expedientes_oportunidad_id_fkey"
            columns: ["oportunidad_id"]
            isOneToOne: false
            referencedRelation: "subv_oportunidades"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subv_expedientes_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "ic_team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subv_expedientes_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
        ]
      }
      subv_fuentes: {
        Row: {
          activa: boolean
          beneficiarios: string | null
          categoria: string | null
          cobertura: string | null
          conector: string | null
          content_hash: string | null
          created_at: string
          dinero_directo: string | null
          frecuencia: string | null
          health_status: string
          id: string
          last_change_at: string | null
          last_checked_at: string | null
          last_error: string | null
          last_success_at: string | null
          limitaciones: string | null
          metodo_conexion: string | null
          naturaleza: string | null
          next_check_at: string | null
          nivel_automatizacion: string | null
          nombre: string
          notas_tecnicas: string | null
          parser_version: string | null
          prioridad: string | null
          que_aporta: string | null
          relev_cultura: string | null
          relev_empresa: string | null
          relev_mujeres: string | null
          relev_tech: string | null
          source_id: string
          subcategoria: string | null
          territorio: string | null
          tipos_oportunidad: string | null
          updated_at: string
          url_portal: string | null
          url_tecnica: string | null
          verificacion: string | null
        }
        ComputedFields: never
        Insert: {
          activa?: boolean
          beneficiarios?: string | null
          categoria?: string | null
          cobertura?: string | null
          conector?: string | null
          content_hash?: string | null
          created_at?: string
          dinero_directo?: string | null
          frecuencia?: string | null
          health_status?: string
          id?: string
          last_change_at?: string | null
          last_checked_at?: string | null
          last_error?: string | null
          last_success_at?: string | null
          limitaciones?: string | null
          metodo_conexion?: string | null
          naturaleza?: string | null
          next_check_at?: string | null
          nivel_automatizacion?: string | null
          nombre: string
          notas_tecnicas?: string | null
          parser_version?: string | null
          prioridad?: string | null
          que_aporta?: string | null
          relev_cultura?: string | null
          relev_empresa?: string | null
          relev_mujeres?: string | null
          relev_tech?: string | null
          source_id: string
          subcategoria?: string | null
          territorio?: string | null
          tipos_oportunidad?: string | null
          updated_at?: string
          url_portal?: string | null
          url_tecnica?: string | null
          verificacion?: string | null
        }
        Update: {
          activa?: boolean
          beneficiarios?: string | null
          categoria?: string | null
          cobertura?: string | null
          conector?: string | null
          content_hash?: string | null
          created_at?: string
          dinero_directo?: string | null
          frecuencia?: string | null
          health_status?: string
          id?: string
          last_change_at?: string | null
          last_checked_at?: string | null
          last_error?: string | null
          last_success_at?: string | null
          limitaciones?: string | null
          metodo_conexion?: string | null
          naturaleza?: string | null
          next_check_at?: string | null
          nivel_automatizacion?: string | null
          nombre?: string
          notas_tecnicas?: string | null
          parser_version?: string | null
          prioridad?: string | null
          que_aporta?: string | null
          relev_cultura?: string | null
          relev_empresa?: string | null
          relev_mujeres?: string | null
          relev_tech?: string | null
          source_id?: string
          subcategoria?: string | null
          territorio?: string | null
          tipos_oportunidad?: string | null
          updated_at?: string
          url_portal?: string | null
          url_tecnica?: string | null
          verificacion?: string | null
        }
        Relationships: []
      }
      subv_oportunidades: {
        Row: {
          analizada_ia: boolean
          bdns: string | null
          content_hash: string | null
          created_at: string
          decidido_at: string | null
          decidido_por: string | null
          descripcion: string | null
          destinatarios: string | null
          detectada_at: string
          duplicate_key: string | null
          estado: string
          excluyentes_ia: string | null
          fecha_limite: string | null
          fecha_publicacion: string | null
          fuente_id: string | null
          id: string
          importe: number | null
          motivo_ia: string | null
          notas: string | null
          organismo: string | null
          score_ia: number | null
          sector: string | null
          source_id: string | null
          source_item_id: string | null
          source_item_url: string | null
          territorio: string | null
          tipo_oportunidad: string | null
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          analizada_ia?: boolean
          bdns?: string | null
          content_hash?: string | null
          created_at?: string
          decidido_at?: string | null
          decidido_por?: string | null
          descripcion?: string | null
          destinatarios?: string | null
          detectada_at?: string
          duplicate_key?: string | null
          estado?: string
          excluyentes_ia?: string | null
          fecha_limite?: string | null
          fecha_publicacion?: string | null
          fuente_id?: string | null
          id?: string
          importe?: number | null
          motivo_ia?: string | null
          notas?: string | null
          organismo?: string | null
          score_ia?: number | null
          sector?: string | null
          source_id?: string | null
          source_item_id?: string | null
          source_item_url?: string | null
          territorio?: string | null
          tipo_oportunidad?: string | null
          titulo: string
          updated_at?: string
        }
        Update: {
          analizada_ia?: boolean
          bdns?: string | null
          content_hash?: string | null
          created_at?: string
          decidido_at?: string | null
          decidido_por?: string | null
          descripcion?: string | null
          destinatarios?: string | null
          detectada_at?: string
          duplicate_key?: string | null
          estado?: string
          excluyentes_ia?: string | null
          fecha_limite?: string | null
          fecha_publicacion?: string | null
          fuente_id?: string | null
          id?: string
          importe?: number | null
          motivo_ia?: string | null
          notas?: string | null
          organismo?: string | null
          score_ia?: number | null
          sector?: string | null
          source_id?: string | null
          source_item_id?: string | null
          source_item_url?: string | null
          territorio?: string | null
          tipo_oportunidad?: string | null
          titulo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "subv_oportunidades_fuente_id_fkey"
            columns: ["fuente_id"]
            isOneToOne: false
            referencedRelation: "subv_fuentes"
            referencedColumns: ["id"]
          },
        ]
      }
      subv_programas: {
        Row: {
          area: string | null
          beneficiarios: string | null
          created_at: string
          id: string
          nombre: string
          por_que_importa: string | null
          recurrencia: string | null
          source_id: string | null
          tipo_apoyo: string | null
          url: string | null
        }
        ComputedFields: never
        Insert: {
          area?: string | null
          beneficiarios?: string | null
          created_at?: string
          id?: string
          nombre: string
          por_que_importa?: string | null
          recurrencia?: string | null
          source_id?: string | null
          tipo_apoyo?: string | null
          url?: string | null
        }
        Update: {
          area?: string | null
          beneficiarios?: string | null
          created_at?: string
          id?: string
          nombre?: string
          por_que_importa?: string | null
          recurrencia?: string | null
          source_id?: string | null
          tipo_apoyo?: string | null
          url?: string | null
        }
        Relationships: []
      }
      subv_taxonomias: {
        Row: {
          definicion: string | null
          grupo: string
          id: string
          valor: string
        }
        ComputedFields: never
        Insert: {
          definicion?: string | null
          grupo: string
          id?: string
          valor: string
        }
        Update: {
          definicion?: string | null
          grupo?: string
          id?: string
          valor?: string
        }
        Relationships: []
      }
      subvencion_documentos: {
        Row: {
          archivo_path: string | null
          created_at: string
          estado: string
          fecha_limite_interna: string | null
          fecha_limite_oficial: string | null
          firmante: string | null
          id: string
          nombre: string
          obligatorio: boolean
          observaciones: string | null
          plantilla_disponible: boolean
          proporcionado_por: string | null
          requiere_firma: boolean
          responsable_person_id: string | null
          subvencion_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archivo_path?: string | null
          created_at?: string
          estado?: string
          fecha_limite_interna?: string | null
          fecha_limite_oficial?: string | null
          firmante?: string | null
          id?: string
          nombre: string
          obligatorio?: boolean
          observaciones?: string | null
          plantilla_disponible?: boolean
          proporcionado_por?: string | null
          requiere_firma?: boolean
          responsable_person_id?: string | null
          subvencion_id: string
          updated_at?: string
        }
        Update: {
          archivo_path?: string | null
          created_at?: string
          estado?: string
          fecha_limite_interna?: string | null
          fecha_limite_oficial?: string | null
          firmante?: string | null
          id?: string
          nombre?: string
          obligatorio?: boolean
          observaciones?: string | null
          plantilla_disponible?: boolean
          proporcionado_por?: string | null
          requiere_firma?: boolean
          responsable_person_id?: string | null
          subvencion_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "subvencion_documentos_responsable_person_id_fkey"
            columns: ["responsable_person_id"]
            isOneToOne: false
            referencedRelation: "ic_team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subvencion_documentos_responsable_person_id_fkey"
            columns: ["responsable_person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subvencion_documentos_subvencion_id_fkey"
            columns: ["subvencion_id"]
            isOneToOne: false
            referencedRelation: "oportunidades_subvenciones"
            referencedColumns: ["id"]
          },
        ]
      }
      subvencion_hitos: {
        Row: {
          alerta_dias: number | null
          calendar_event_id: string | null
          created_at: string
          estado: string
          fecha_interna: string | null
          fecha_oficial: string | null
          id: string
          nombre: string
          responsable_person_id: string | null
          subvencion_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          alerta_dias?: number | null
          calendar_event_id?: string | null
          created_at?: string
          estado?: string
          fecha_interna?: string | null
          fecha_oficial?: string | null
          id?: string
          nombre: string
          responsable_person_id?: string | null
          subvencion_id: string
          updated_at?: string
        }
        Update: {
          alerta_dias?: number | null
          calendar_event_id?: string | null
          created_at?: string
          estado?: string
          fecha_interna?: string | null
          fecha_oficial?: string | null
          id?: string
          nombre?: string
          responsable_person_id?: string | null
          subvencion_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "subvencion_hitos_calendar_event_id_fkey"
            columns: ["calendar_event_id"]
            isOneToOne: false
            referencedRelation: "calendar_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subvencion_hitos_responsable_person_id_fkey"
            columns: ["responsable_person_id"]
            isOneToOne: false
            referencedRelation: "ic_team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subvencion_hitos_responsable_person_id_fkey"
            columns: ["responsable_person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subvencion_hitos_subvencion_id_fkey"
            columns: ["subvencion_id"]
            isOneToOne: false
            referencedRelation: "oportunidades_subvenciones"
            referencedColumns: ["id"]
          },
        ]
      }
      subvencion_partidas: {
        Row: {
          aportacion_propia: number
          categoria: string | null
          concepto: string
          created_at: string
          factura_recibida: boolean
          gasto_elegible: number
          general_budget_category: Database["public"]["Enums"]["ic_budget_category"]
          general_budget_line_id: string | null
          general_budget_month: number | null
          general_budget_year: number | null
          id: string
          justificado: boolean
          pagado: boolean
          porcentaje_financiable: number | null
          presupuesto_oferta_recibido: boolean
          presupuesto_previsto: number
          proveedor: string | null
          sent_to_general_budget_at: string | null
          subvencion_id: string
          subvencion_imputable: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          aportacion_propia?: number
          categoria?: string | null
          concepto: string
          created_at?: string
          factura_recibida?: boolean
          gasto_elegible?: number
          general_budget_category?: Database["public"]["Enums"]["ic_budget_category"]
          general_budget_line_id?: string | null
          general_budget_month?: number | null
          general_budget_year?: number | null
          id?: string
          justificado?: boolean
          pagado?: boolean
          porcentaje_financiable?: number | null
          presupuesto_oferta_recibido?: boolean
          presupuesto_previsto?: number
          proveedor?: string | null
          sent_to_general_budget_at?: string | null
          subvencion_id: string
          subvencion_imputable?: number
          updated_at?: string
        }
        Update: {
          aportacion_propia?: number
          categoria?: string | null
          concepto?: string
          created_at?: string
          factura_recibida?: boolean
          gasto_elegible?: number
          general_budget_category?: Database["public"]["Enums"]["ic_budget_category"]
          general_budget_line_id?: string | null
          general_budget_month?: number | null
          general_budget_year?: number | null
          id?: string
          justificado?: boolean
          pagado?: boolean
          porcentaje_financiable?: number | null
          presupuesto_oferta_recibido?: boolean
          presupuesto_previsto?: number
          proveedor?: string | null
          sent_to_general_budget_at?: string | null
          subvencion_id?: string
          subvencion_imputable?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "subvencion_partidas_general_budget_line_id_fkey"
            columns: ["general_budget_line_id"]
            isOneToOne: false
            referencedRelation: "ic_budget_lines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subvencion_partidas_subvencion_id_fkey"
            columns: ["subvencion_id"]
            isOneToOne: false
            referencedRelation: "oportunidades_subvenciones"
            referencedColumns: ["id"]
          },
        ]
      }
      subvencion_tareas: {
        Row: {
          action_id: string | null
          created_at: string
          dependencia_id: string | null
          documento_id: string | null
          estado: string
          fecha_limite: string | null
          id: string
          prioridad: string
          responsable_person_id: string | null
          subvencion_id: string
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          action_id?: string | null
          created_at?: string
          dependencia_id?: string | null
          documento_id?: string | null
          estado?: string
          fecha_limite?: string | null
          id?: string
          prioridad?: string
          responsable_person_id?: string | null
          subvencion_id: string
          titulo: string
          updated_at?: string
        }
        Update: {
          action_id?: string | null
          created_at?: string
          dependencia_id?: string | null
          documento_id?: string | null
          estado?: string
          fecha_limite?: string | null
          id?: string
          prioridad?: string
          responsable_person_id?: string | null
          subvencion_id?: string
          titulo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "subvencion_tareas_action_id_fkey"
            columns: ["action_id"]
            isOneToOne: false
            referencedRelation: "actions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subvencion_tareas_dependencia_id_fkey"
            columns: ["dependencia_id"]
            isOneToOne: false
            referencedRelation: "subvencion_tareas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subvencion_tareas_documento_id_fkey"
            columns: ["documento_id"]
            isOneToOne: false
            referencedRelation: "subvencion_documentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subvencion_tareas_responsable_person_id_fkey"
            columns: ["responsable_person_id"]
            isOneToOne: false
            referencedRelation: "ic_team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subvencion_tareas_responsable_person_id_fkey"
            columns: ["responsable_person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subvencion_tareas_subvencion_id_fkey"
            columns: ["subvencion_id"]
            isOneToOne: false
            referencedRelation: "oportunidades_subvenciones"
            referencedColumns: ["id"]
          },
        ]
      }
      subvencion_versiones_presentacion: {
        Row: {
          created_at: string
          id: string
          snapshot: NonNullable<Json>
          subvencion_id: string
          version: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          snapshot: NonNullable<Json>
          subvencion_id: string
          version: number
        }
        Update: {
          created_at?: string
          id?: string
          snapshot?: NonNullable<Json>
          subvencion_id?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "subvencion_versiones_presentacion_subvencion_id_fkey"
            columns: ["subvencion_id"]
            isOneToOne: false
            referencedRelation: "oportunidades_subvenciones"
            referencedColumns: ["id"]
          },
        ]
      }
      target_accounts: {
        Row: {
          account_type: string
          created_at: string
          decks_sent: number
          id: string
          last_contact_date: string | null
          name: string
          next_step: string | null
          next_step_date: string | null
          notes: string | null
          other_label: string | null
          priority: Database["public"]["Enums"]["target_account_priority"]
          production_company_id: string | null
          responsible_person_id: string | null
          roster_kind: string | null
          sector: string | null
          status: Database["public"]["Enums"]["target_account_status"]
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          account_type?: string
          created_at?: string
          decks_sent?: number
          id?: string
          last_contact_date?: string | null
          name: string
          next_step?: string | null
          next_step_date?: string | null
          notes?: string | null
          other_label?: string | null
          priority?: Database["public"]["Enums"]["target_account_priority"]
          production_company_id?: string | null
          responsible_person_id?: string | null
          roster_kind?: string | null
          sector?: string | null
          status?: Database["public"]["Enums"]["target_account_status"]
          updated_at?: string
          website?: string | null
        }
        Update: {
          account_type?: string
          created_at?: string
          decks_sent?: number
          id?: string
          last_contact_date?: string | null
          name?: string
          next_step?: string | null
          next_step_date?: string | null
          notes?: string | null
          other_label?: string | null
          priority?: Database["public"]["Enums"]["target_account_priority"]
          production_company_id?: string | null
          responsible_person_id?: string | null
          roster_kind?: string | null
          sector?: string | null
          status?: Database["public"]["Enums"]["target_account_status"]
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
      templates: {
        Row: {
          activo: boolean
          agente_autorizado: string[]
          contenido: string
          creado_por: string | null
          created_at: string
          descripcion: string | null
          id: string
          idioma: Database["public"]["Enums"]["template_idioma"]
          nombre: string
          tipo: Database["public"]["Enums"]["template_tipo"]
          updated_at: string
          uso_agentes: boolean
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          agente_autorizado?: string[]
          contenido?: string
          creado_por?: string | null
          created_at?: string
          descripcion?: string | null
          id?: string
          idioma?: Database["public"]["Enums"]["template_idioma"]
          nombre: string
          tipo?: Database["public"]["Enums"]["template_tipo"]
          updated_at?: string
          uso_agentes?: boolean
        }
        Update: {
          activo?: boolean
          agente_autorizado?: string[]
          contenido?: string
          creado_por?: string | null
          created_at?: string
          descripcion?: string | null
          id?: string
          idioma?: Database["public"]["Enums"]["template_idioma"]
          nombre?: string
          tipo?: Database["public"]["Enums"]["template_tipo"]
          updated_at?: string
          uso_agentes?: boolean
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      ic_team: {
        Row: {
          composer_id: string | null
          created_at: string | null
          email: string | null
          full_name: string | null
          id: string | null
          notes: string | null
          phone: string | null
          role: Database["public"]["Enums"]["person_role"] | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          composer_id?: string | null
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id?: string | null
          notes?: string | null
          phone?: string | null
          role?: Database["public"]["Enums"]["person_role"] | null
          updated_at?: string | null
        }
        Update: {
          composer_id?: string | null
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id?: string | null
          notes?: string | null
          phone?: string | null
          role?: Database["public"]["Enums"]["person_role"] | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "people_composer_id_fkey"
            columns: ["composer_id"]
            isOneToOne: true
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
        ]
      }
      productions_roster_view: {
        Row: {
          composer_id: string | null
          created_at: string | null
          delivery_date: string | null
          fee_amount: number | null
          id: string | null
          kind: string | null
          premiere_date: string | null
          status: Database["public"]["Enums"]["production_status"] | null
          title: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          composer_id?: string | null
          created_at?: string | null
          delivery_date?: string | null
          fee_amount?: number | null
          id?: string | null
          kind?: string | null
          premiere_date?: string | null
          status?: Database["public"]["Enums"]["production_status"] | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          composer_id?: string | null
          created_at?: string | null
          delivery_date?: string | null
          fee_amount?: number | null
          id?: string | null
          kind?: string | null
          premiere_date?: string | null
          status?: Database["public"]["Enums"]["production_status"] | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "productions_composer_fk"
            columns: ["composer_id"]
            isOneToOne: false
            referencedRelation: "composers"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      add_business_days: { Args: { _d: string; _n: number }; Returns: string }
      backfill_spanish_films_to_productions: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_count: number
          linked_count: number
        }[]
      }
      can_access_composer: { Args: { _composer_id: string }; Returns: boolean }
      can_access_production: {
        Args: { _production_id: string }
        Returns: boolean
      }
      can_edit_composer_plan: {
        Args: { _composer_id: string }
        Returns: boolean
      }
      can_view_composer_plan: {
        Args: { _composer_id: string }
        Returns: boolean
      }
      career_plan_composer: { Args: { _plan_id: string }; Returns: string }
      current_user_is_admin: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      current_user_is_big_c: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      current_user_is_staff: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      deadline_owner_person: { Args: { _composer_id: string }; Returns: string }
      detect_ic_personas: { Args: { _names: string[] }; Returns: string[] }
      ensure_composer_chat_channels: {
        Args: { _composer_id: string }
        Returns: undefined
      }
      ensure_production_chat_channel: {
        Args: { _composer_id: string; _production_id: string }
        Returns: string
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      ic_composer_ids: { Args: { _names: string[] }; Returns: string[] }
      link_composer_to_user: {
        Args: { _composer_id: string }
        Returns: undefined
      }
      next_billing_order_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      notify_roster_income_gaps: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      portal_my_tasks: {
        Args: { _composer_id: string }
        Returns: {
          done: boolean
          due_date: string
          id: string
          notes: string
          production_id: string
          production_title: string
          title: string
        }[]
      }
      portal_set_expense_invoice_flags: {
        Args: { _issued: boolean; _line_id: string; _settled: boolean }
        Returns: undefined
      }
      portal_set_task_done: {
        Args: { _done: boolean; _task_id: string }
        Returns: undefined
      }
      roster_occupancy_months: {
        Args: { _months?: number }
        Returns: {
          billing_amount: number
          composer_id: string
          has_billing: boolean
          has_negotiation: boolean
          has_production: boolean
          month: string
        }[]
      }
      show_limit: { Args: Record<PropertyKey, never>; Returns: number }
      show_trgm: { Args: { "": string }; Returns: string[] }
      split_production_for_composer: {
        Args: { _composer_id: string; _production_id: string }
        Returns: string
      }
    }
    Enums: {
      action_area:
        | "roster"
        | "oportunidades"
        | "economico"
        | "legal"
        | "marketing"
        | "general"
        | "produccion"
        | "comunicacion"
      agent_action_status: "pending" | "approved" | "rejected" | "failed"
      app_role: "admin" | "composer" | "team"
      availability_kind:
        | "libre"
        | "ocupado"
        | "vacaciones"
        | "personal"
        | "produccion"
        | "facturacion"
        | "pago"
        | "cobro"
      availability_status: "available" | "partial" | "unavailable"
      billing_invoice_status: "emitida" | "cobrada" | "anulada"
      billing_order_status: "borrador" | "enviada" | "facturada" | "anulada"
      billing_sprint_kind: "trabajo" | "comision"
      billing_sprint_status: "pendiente" | "facturado" | "cobrado"
      calendar_category:
        | "operativo"
        | "marketing"
        | "facturacion"
        | "personal"
        | "legal"
      calendar_subject_type:
        | "person"
        | "production"
        | "opportunity"
        | "composer"
        | "contract"
        | "production_company"
        | "platform"
        | "festival"
        | "award"
        | "grant"
        | "campaign"
        | "media_outlet"
        | "media_coverage"
        | "public_appearance"
        | "target_account"
      campana_estado:
        | "planificada"
        | "activa"
        | "completada"
        | "pausada"
        | "cancelada"
      campana_tipo:
        | "digital"
        | "prensa"
        | "sinc"
        | "festival"
        | "academica"
        | "otra"
      career_action_type:
        | "Pitch"
        | "Reunión con productor"
        | "Festival"
        | "Evento"
        | "Formación"
        | "Lanzamiento de música"
        | "Campaña de marketing"
        | "Construcción de identidad"
        | "Otro"
      career_link_type: "Producción" | "Oportunidad" | "Tarea" | "Ninguno"
      career_metric:
        | "pitches"
        | "facturacion"
        | "tracks_publicados"
        | "premios_nominaciones"
        | "proyectos_internacionales"
        | "cobertura_prensa"
        | "sincronizaciones"
      career_social_network:
        | "Spotify"
        | "LinkedIn"
        | "Instagram"
        | "Facebook"
        | "TikTok"
        | "YouTube"
      case_study_visibility: "interna" | "externa"
      chat_channel_kind:
        | "general"
        | "producciones"
        | "oportunidades"
        | "facturacion"
        | "actas"
        | "calendario"
        | "contratos"
        | "produccion"
      composer_team_role:
        | "agente"
        | "manager"
        | "producer"
        | "comunicacion"
        | "facturacion"
        | "pagos"
        | "otro"
      contract_direction_v2: "ic_roster" | "roster_productora" | "ic_productora"
      contract_language: "ca" | "es" | "en"
      contract_sign_status:
        | "borrador"
        | "enviado"
        | "en_revision"
        | "firmado"
        | "vencido"
        | "cancelado"
      contrato_ic_tipo:
        | "laboral_indefinido"
        | "laboral_temporal"
        | "freelance"
        | "proveedor"
        | "otro"
      deal_memo_estado:
        | "borrador"
        | "generando"
        | "revision_interna"
        | "corrigiendo"
        | "revision_final"
        | "enviado"
        | "respondido"
        | "cerrado"
        | "cancelado"
      deck_purpose: "corto" | "largo" | "generico" | "por_cliente" | "sector"
      default_platform_name: "ReelCrafter" | "Web" | "IMDB"
      dm_contacto_tipo: "interno" | "cliente" | "contraparte" | "validador"
      dm_evento_tipo:
        | "creado"
        | "version_generada"
        | "enviado_a_revisor_interno"
        | "aprobado_revisor_interno"
        | "correcciones_solicitadas"
        | "enviado_a_validador_final"
        | "aprobado_final"
        | "enviado_a_destinatario"
        | "respuesta_recibida"
        | "reminder_enviado"
        | "cerrado"
      dm_version_origen: "agente_ia" | "correccion_humana"
      festival_estado:
        | "Identificado"
        | "En preparación"
        | "Inscrito"
        | "Seleccionado"
        | "No seleccionado"
        | "Premio obtenido"
      festival_tier: "A" | "Internacional" | "Nacional" | "Regional"
      festival_tipo:
        | "Competición"
        | "Mercado"
        | "Música"
        | "Documental"
        | "Cortometraje"
        | "Animación"
        | "Otro"
      film_format:
        | "feature"
        | "series"
        | "doc"
        | "short"
        | "spot"
        | "game"
        | "other"
      genero_persona: "mujer" | "hombre" | "no_binario" | "no_indica"
      ic_budget_category:
        | "ingreso_comision"
        | "ingreso_otros"
        | "gasto_personal"
        | "gasto_operativo"
        | "gasto_marketing"
        | "gasto_otros"
      ic_rol:
        | "direccion"
        | "representacion"
        | "produccion"
        | "administracion"
        | "marketing"
        | "comunicacion"
        | "legal"
        | "otro"
      ic_team_function:
        | "equipo_virtual"
        | "direccion_general"
        | "agente"
        | "produccion"
        | "post_produccion"
        | "legal"
        | "legal_externo"
        | "validacion_contratos_deal_memos"
        | "onboarding_clientes"
        | "discografica"
        | "editorial"
        | "ai_reminder"
        | "ai_deal_memos"
        | "ai_contratos"
        | "ai_facturacion"
        | "ai_cobros"
        | "ai_calendarios_preavisos"
        | "ai_control_agentes_ai"
        | "administracion"
        | "contabilidad"
        | "fiscal"
        | "pagos_y_cobros"
        | "bancos_y_tesoreria"
        | "facturacion"
        | "diseno"
        | "marketing"
        | "comunicacion"
        | "paid_media"
        | "analytics"
        | "prensa"
        | "pr"
        | "institucional"
        | "editores"
        | "sellos"
        | "reels_background_av"
        | "fotos_videos_clientes"
        | "seguimiento_producciones"
        | "ai_envia_presus_productoras"
        | "manager"
      intl_propuesta_estado:
        | "sin_propuesta"
        | "propuesta_enviada"
        | "aceptada"
        | "rechazada"
        | "en_curso"
      intl_prospect_tipo:
        | "productora"
        | "plataforma"
        | "supervisor_musical"
        | "otro"
      marketing_campaign_canal:
        | "instagram"
        | "linkedin"
        | "prensa"
        | "festival"
        | "publicidad_pagada"
        | "email"
        | "otro"
      marketing_language: "es" | "en" | "ca" | "fr" | "pt" | "other"
      obligacion_estado: "pendiente" | "completada" | "vencida"
      opp_phase:
        | "desarrollo"
        | "preproduccion"
        | "rodaje"
        | "postproduccion"
        | "finalizado"
        | "estreno"
      opp_priority: "alta" | "media" | "baja"
      opp_production_genre: "ficcion" | "animacion" | "no_ficcion"
      opp_production_type:
        | "pelicula"
        | "serie"
        | "documental"
        | "animacion"
        | "otro"
      opportunity_kind:
        | "fichaje"
        | "pitch"
        | "fichaje_productora"
        | "presentar_ic"
      opportunity_status:
        | "identificado"
        | "primer_contacto"
        | "propuesta_enviada"
        | "negociacion"
        | "cerrado"
        | "descartado"
        | "sin_contacto"
        | "contactado"
        | "reunion"
        | "cliente_activo"
        | "en_pausa"
      outreach_template_kind:
        | "cold"
        | "follow_up"
        | "propuesta_economica"
        | "nda"
        | "agradecimiento"
        | "otro"
      partner_ambito: "Local" | "Nacional" | "Internacional"
      partner_tipo: "Productora" | "Medio" | "Institución" | "Plataforma"
      person_role:
        | "ic_team"
        | "composer"
        | "artist"
        | "supervisor"
        | "specialist"
        | "curator"
        | "other"
        | "productor_musical"
      platform_status: "Actualizado" | "Desactualizado" | "Sin perfil"
      premio_estado:
        | "Identificado"
        | "Candidatura enviada"
        | "Nominado"
        | "Premio obtenido"
        | "No seleccionado"
      prensa_iniciativa: "Reactiva" | "Proactiva" | "Autocandidatura"
      press_kit_scope: "ic_global" | "compositor"
      production_kind:
        | "cine"
        | "serie"
        | "plataforma"
        | "publicidad"
        | "videojuego"
        | "documental"
        | "programa_tv"
        | "teatro"
        | "produccion_especial"
      production_status:
        | "pitch_enviado"
        | "negociacion"
        | "contrato_firmado"
        | "fechas_rodaje"
        | "fechas_montaje"
        | "entrega_visuales"
        | "corte_intermedio_1"
        | "corte_intermedio_2"
        | "corte_intermedio_3"
        | "entrega_musica"
        | "mezclas"
        | "sprint_1"
        | "sprint_2"
        | "sprint_3"
        | "sprint_4"
        | "sprint_5"
        | "sprint_6"
        | "facturado"
        | "cobrado"
        | "compositor_confirmado"
        | "compositor_descartado"
        | "presupuesto_enviado"
        | "presupuesto_confirmado"
        | "contrato_enviado"
        | "contrato_negociacion"
        | "visuales_entregados"
        | "en_composicion"
        | "en_produccion"
        | "en_mezclas"
        | "entrega_parcial"
        | "entrega_total"
        | "entregables_completados"
        | "finalizada"
        | "estrenada"
        | "comunicado_estreno"
        | "nominada"
        | "premiada"
        | "comunicada_nominacion"
        | "comunicado_premio"
      profile_status: "pending" | "active" | "rejected"
      prospeccion_estado:
        | "sin_valorar"
        | "interesa_contactar"
        | "contactada"
        | "descartada"
      provider_kind:
        | "estudio_grabacion"
        | "mezcla"
        | "mastering"
        | "musico"
        | "orquesta"
        | "copista"
        | "editor_musical"
        | "sonido"
        | "post_produccion"
        | "abogado"
        | "gestoria"
        | "fotografo"
        | "video"
        | "diseno"
        | "web"
        | "pr_marketing"
        | "otros"
      publicacion_canal:
        | "instagram"
        | "linkedin"
        | "spotify"
        | "tiktok"
        | "youtube"
        | "facebook"
        | "web"
        | "newsletter"
        | "prensa"
        | "otro"
      publicacion_estado: "borrador" | "programado" | "publicado"
      publicacion_tipo:
        | "post"
        | "story"
        | "reel"
        | "newsletter"
        | "nota_prensa"
        | "entrevista"
        | "comunicado"
        | "otro"
      representation_status:
        | "activo"
        | "pausa"
        | "en_negociacion"
        | "finalizado"
        | "prospeccion"
        | "objetivo"
      representation_tier: "A" | "B" | "C" | "desarrollo" | "D" | "E"
      roster_prospect_estado:
        | "sin_contacto"
        | "contactado"
        | "reunion_mantenida"
        | "en_negociacion"
        | "oferta_enviada"
        | "aceptado"
        | "rechazado_ic"
        | "rechazado_compositor"
        | "en_pausa"
      roster_role:
        | "composer"
        | "artist"
        | "supervisor"
        | "specialist"
        | "curator"
        | "other"
        | "ic_company"
        | "productor_musical"
      social_asset_kind: "image" | "video" | "audio" | "gif" | "documento"
      social_channel:
        | "instagram"
        | "facebook"
        | "linkedin"
        | "youtube"
        | "tiktok"
        | "otra"
      social_format:
        | "feed"
        | "reel"
        | "story"
        | "carousel"
        | "video"
        | "live"
        | "articulo"
      social_post_status:
        | "borrador"
        | "en_revision"
        | "aprobado"
        | "programado"
        | "publicado"
        | "archivado"
      subvencion_ambito:
        | "Local"
        | "Autonómico"
        | "Nacional"
        | "Europeo"
        | "Internacional"
      subvencion_estado:
        | "Sin valorar"
        | "En preparación"
        | "Solicitada"
        | "Concedida"
        | "Denegada"
      subvencion_tipo:
        | "Producción musical"
        | "Internacionalización"
        | "Formación"
        | "Investigación"
        | "Otro"
      target_account_priority: "alta" | "media" | "baja"
      target_account_status:
        | "sin_contacto"
        | "contactado"
        | "reunion"
        | "propuesta_enviada"
        | "cliente_activo"
        | "en_pausa"
        | "descartado"
      template_idioma: "castellano" | "catalan" | "ingles" | "otro"
      template_tipo:
        | "contrato"
        | "deal_memo"
        | "adenda"
        | "contrato_laboral"
        | "contrato_proveedor"
        | "presupuesto"
        | "email_cliente"
        | "email_produccion"
        | "email_proveedor"
        | "comunicado_interno"
        | "otro"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      action_area: [
        "roster",
        "oportunidades",
        "economico",
        "legal",
        "marketing",
        "general",
        "produccion",
        "comunicacion",
      ],
      agent_action_status: ["pending", "approved", "rejected", "failed"],
      app_role: ["admin", "composer", "team"],
      availability_kind: [
        "libre",
        "ocupado",
        "vacaciones",
        "personal",
        "produccion",
        "facturacion",
        "pago",
        "cobro",
      ],
      availability_status: ["available", "partial", "unavailable"],
      billing_invoice_status: ["emitida", "cobrada", "anulada"],
      billing_order_status: ["borrador", "enviada", "facturada", "anulada"],
      billing_sprint_kind: ["trabajo", "comision"],
      billing_sprint_status: ["pendiente", "facturado", "cobrado"],
      calendar_category: [
        "operativo",
        "marketing",
        "facturacion",
        "personal",
        "legal",
      ],
      calendar_subject_type: [
        "person",
        "production",
        "opportunity",
        "composer",
        "contract",
        "production_company",
        "platform",
        "festival",
        "award",
        "grant",
        "campaign",
        "media_outlet",
        "media_coverage",
        "public_appearance",
        "target_account",
      ],
      campana_estado: [
        "planificada",
        "activa",
        "completada",
        "pausada",
        "cancelada",
      ],
      campana_tipo: [
        "digital",
        "prensa",
        "sinc",
        "festival",
        "academica",
        "otra",
      ],
      career_action_type: [
        "Pitch",
        "Reunión con productor",
        "Festival",
        "Evento",
        "Formación",
        "Lanzamiento de música",
        "Campaña de marketing",
        "Construcción de identidad",
        "Otro",
      ],
      career_link_type: ["Producción", "Oportunidad", "Tarea", "Ninguno"],
      career_metric: [
        "pitches",
        "facturacion",
        "tracks_publicados",
        "premios_nominaciones",
        "proyectos_internacionales",
        "cobertura_prensa",
        "sincronizaciones",
      ],
      career_social_network: [
        "Spotify",
        "LinkedIn",
        "Instagram",
        "Facebook",
        "TikTok",
        "YouTube",
      ],
      case_study_visibility: ["interna", "externa"],
      chat_channel_kind: [
        "general",
        "producciones",
        "oportunidades",
        "facturacion",
        "actas",
        "calendario",
        "contratos",
        "produccion",
      ],
      composer_team_role: [
        "agente",
        "manager",
        "producer",
        "comunicacion",
        "facturacion",
        "pagos",
        "otro",
      ],
      contract_direction_v2: [
        "ic_roster",
        "roster_productora",
        "ic_productora",
      ],
      contract_language: ["ca", "es", "en"],
      contract_sign_status: [
        "borrador",
        "enviado",
        "en_revision",
        "firmado",
        "vencido",
        "cancelado",
      ],
      contrato_ic_tipo: [
        "laboral_indefinido",
        "laboral_temporal",
        "freelance",
        "proveedor",
        "otro",
      ],
      deal_memo_estado: [
        "borrador",
        "generando",
        "revision_interna",
        "corrigiendo",
        "revision_final",
        "enviado",
        "respondido",
        "cerrado",
        "cancelado",
      ],
      deck_purpose: ["corto", "largo", "generico", "por_cliente", "sector"],
      default_platform_name: ["ReelCrafter", "Web", "IMDB"],
      dm_contacto_tipo: ["interno", "cliente", "contraparte", "validador"],
      dm_evento_tipo: [
        "creado",
        "version_generada",
        "enviado_a_revisor_interno",
        "aprobado_revisor_interno",
        "correcciones_solicitadas",
        "enviado_a_validador_final",
        "aprobado_final",
        "enviado_a_destinatario",
        "respuesta_recibida",
        "reminder_enviado",
        "cerrado",
      ],
      dm_version_origen: ["agente_ia", "correccion_humana"],
      festival_estado: [
        "Identificado",
        "En preparación",
        "Inscrito",
        "Seleccionado",
        "No seleccionado",
        "Premio obtenido",
      ],
      festival_tier: ["A", "Internacional", "Nacional", "Regional"],
      festival_tipo: [
        "Competición",
        "Mercado",
        "Música",
        "Documental",
        "Cortometraje",
        "Animación",
        "Otro",
      ],
      film_format: [
        "feature",
        "series",
        "doc",
        "short",
        "spot",
        "game",
        "other",
      ],
      genero_persona: ["mujer", "hombre", "no_binario", "no_indica"],
      ic_budget_category: [
        "ingreso_comision",
        "ingreso_otros",
        "gasto_personal",
        "gasto_operativo",
        "gasto_marketing",
        "gasto_otros",
      ],
      ic_rol: [
        "direccion",
        "representacion",
        "produccion",
        "administracion",
        "marketing",
        "comunicacion",
        "legal",
        "otro",
      ],
      ic_team_function: [
        "equipo_virtual",
        "direccion_general",
        "agente",
        "produccion",
        "post_produccion",
        "legal",
        "legal_externo",
        "validacion_contratos_deal_memos",
        "onboarding_clientes",
        "discografica",
        "editorial",
        "ai_reminder",
        "ai_deal_memos",
        "ai_contratos",
        "ai_facturacion",
        "ai_cobros",
        "ai_calendarios_preavisos",
        "ai_control_agentes_ai",
        "administracion",
        "contabilidad",
        "fiscal",
        "pagos_y_cobros",
        "bancos_y_tesoreria",
        "facturacion",
        "diseno",
        "marketing",
        "comunicacion",
        "paid_media",
        "analytics",
        "prensa",
        "pr",
        "institucional",
        "editores",
        "sellos",
        "reels_background_av",
        "fotos_videos_clientes",
        "seguimiento_producciones",
        "ai_envia_presus_productoras",
        "manager",
      ],
      intl_propuesta_estado: [
        "sin_propuesta",
        "propuesta_enviada",
        "aceptada",
        "rechazada",
        "en_curso",
      ],
      intl_prospect_tipo: [
        "productora",
        "plataforma",
        "supervisor_musical",
        "otro",
      ],
      marketing_campaign_canal: [
        "instagram",
        "linkedin",
        "prensa",
        "festival",
        "publicidad_pagada",
        "email",
        "otro",
      ],
      marketing_language: ["es", "en", "ca", "fr", "pt", "other"],
      obligacion_estado: ["pendiente", "completada", "vencida"],
      opp_phase: [
        "desarrollo",
        "preproduccion",
        "rodaje",
        "postproduccion",
        "finalizado",
        "estreno",
      ],
      opp_priority: ["alta", "media", "baja"],
      opp_production_genre: ["ficcion", "animacion", "no_ficcion"],
      opp_production_type: [
        "pelicula",
        "serie",
        "documental",
        "animacion",
        "otro",
      ],
      opportunity_kind: [
        "fichaje",
        "pitch",
        "fichaje_productora",
        "presentar_ic",
      ],
      opportunity_status: [
        "identificado",
        "primer_contacto",
        "propuesta_enviada",
        "negociacion",
        "cerrado",
        "descartado",
        "sin_contacto",
        "contactado",
        "reunion",
        "cliente_activo",
        "en_pausa",
      ],
      outreach_template_kind: [
        "cold",
        "follow_up",
        "propuesta_economica",
        "nda",
        "agradecimiento",
        "otro",
      ],
      partner_ambito: ["Local", "Nacional", "Internacional"],
      partner_tipo: ["Productora", "Medio", "Institución", "Plataforma"],
      person_role: [
        "ic_team",
        "composer",
        "artist",
        "supervisor",
        "specialist",
        "curator",
        "other",
        "productor_musical",
      ],
      platform_status: ["Actualizado", "Desactualizado", "Sin perfil"],
      premio_estado: [
        "Identificado",
        "Candidatura enviada",
        "Nominado",
        "Premio obtenido",
        "No seleccionado",
      ],
      prensa_iniciativa: ["Reactiva", "Proactiva", "Autocandidatura"],
      press_kit_scope: ["ic_global", "compositor"],
      production_kind: [
        "cine",
        "serie",
        "plataforma",
        "publicidad",
        "videojuego",
        "documental",
        "programa_tv",
        "teatro",
        "produccion_especial",
      ],
      production_status: [
        "pitch_enviado",
        "negociacion",
        "contrato_firmado",
        "fechas_rodaje",
        "fechas_montaje",
        "entrega_visuales",
        "corte_intermedio_1",
        "corte_intermedio_2",
        "corte_intermedio_3",
        "entrega_musica",
        "mezclas",
        "sprint_1",
        "sprint_2",
        "sprint_3",
        "sprint_4",
        "sprint_5",
        "sprint_6",
        "facturado",
        "cobrado",
        "compositor_confirmado",
        "compositor_descartado",
        "presupuesto_enviado",
        "presupuesto_confirmado",
        "contrato_enviado",
        "contrato_negociacion",
        "visuales_entregados",
        "en_composicion",
        "en_produccion",
        "en_mezclas",
        "entrega_parcial",
        "entrega_total",
        "entregables_completados",
        "finalizada",
        "estrenada",
        "comunicado_estreno",
        "nominada",
        "premiada",
        "comunicada_nominacion",
        "comunicado_premio",
      ],
      profile_status: ["pending", "active", "rejected"],
      prospeccion_estado: [
        "sin_valorar",
        "interesa_contactar",
        "contactada",
        "descartada",
      ],
      provider_kind: [
        "estudio_grabacion",
        "mezcla",
        "mastering",
        "musico",
        "orquesta",
        "copista",
        "editor_musical",
        "sonido",
        "post_produccion",
        "abogado",
        "gestoria",
        "fotografo",
        "video",
        "diseno",
        "web",
        "pr_marketing",
        "otros",
      ],
      publicacion_canal: [
        "instagram",
        "linkedin",
        "spotify",
        "tiktok",
        "youtube",
        "facebook",
        "web",
        "newsletter",
        "prensa",
        "otro",
      ],
      publicacion_estado: ["borrador", "programado", "publicado"],
      publicacion_tipo: [
        "post",
        "story",
        "reel",
        "newsletter",
        "nota_prensa",
        "entrevista",
        "comunicado",
        "otro",
      ],
      representation_status: [
        "activo",
        "pausa",
        "en_negociacion",
        "finalizado",
        "prospeccion",
        "objetivo",
      ],
      representation_tier: ["A", "B", "C", "desarrollo", "D", "E"],
      roster_prospect_estado: [
        "sin_contacto",
        "contactado",
        "reunion_mantenida",
        "en_negociacion",
        "oferta_enviada",
        "aceptado",
        "rechazado_ic",
        "rechazado_compositor",
        "en_pausa",
      ],
      roster_role: [
        "composer",
        "artist",
        "supervisor",
        "specialist",
        "curator",
        "other",
        "ic_company",
        "productor_musical",
      ],
      social_asset_kind: ["image", "video", "audio", "gif", "documento"],
      social_channel: [
        "instagram",
        "facebook",
        "linkedin",
        "youtube",
        "tiktok",
        "otra",
      ],
      social_format: [
        "feed",
        "reel",
        "story",
        "carousel",
        "video",
        "live",
        "articulo",
      ],
      social_post_status: [
        "borrador",
        "en_revision",
        "aprobado",
        "programado",
        "publicado",
        "archivado",
      ],
      subvencion_ambito: [
        "Local",
        "Autonómico",
        "Nacional",
        "Europeo",
        "Internacional",
      ],
      subvencion_estado: [
        "Sin valorar",
        "En preparación",
        "Solicitada",
        "Concedida",
        "Denegada",
      ],
      subvencion_tipo: [
        "Producción musical",
        "Internacionalización",
        "Formación",
        "Investigación",
        "Otro",
      ],
      target_account_priority: ["alta", "media", "baja"],
      target_account_status: [
        "sin_contacto",
        "contactado",
        "reunion",
        "propuesta_enviada",
        "cliente_activo",
        "en_pausa",
        "descartado",
      ],
      template_idioma: ["castellano", "catalan", "ingles", "otro"],
      template_tipo: [
        "contrato",
        "deal_memo",
        "adenda",
        "contrato_laboral",
        "contrato_proveedor",
        "presupuesto",
        "email_cliente",
        "email_produccion",
        "email_proveedor",
        "comunicado_interno",
        "otro",
      ],
    },
  },
} as const
