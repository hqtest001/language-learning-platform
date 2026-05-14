
import { createClient } from '@supabase/supabase-js';

// 注意：在实际项目中，这些配置应该从环境变量获取
// 由于这是演示项目，我们将使用 mock 数据而不是真实的 Supabase
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://example.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'example-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
