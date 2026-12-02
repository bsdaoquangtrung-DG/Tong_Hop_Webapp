/**
 * CẤU HÌNH KẾT NỐI SUPABASE THỰC TẾ
 * KHOA VI SINH – BỆNH VIỆN ĐA KHOA ĐỨC GIANG
 */

const SUPABASE_CONFIG = {
  // Thông tin kết nối Supabase thực tế đang hoạt động (Khoa Vi sinh - BVĐK Đức Giang)
  url: "https://wbzjkwudiaeisujoimfi.supabase.co",
  publishableKey: "sb_publishable_HppbYtatmqwp1J3AdKvPkQ_txIxguvc",

  // Đường dẫn đồng bộ dữ liệu tập trung đa thiết bị (Máy tính ↔ Điện thoại ↔ Tablet)
  // Lưu tách biệt trong thư mục _portal_sync để không ảnh hưởng tài liệu quy trình SOP
  syncBucket: "tai-lieu",
  syncObjectPath: "_portal_sync/portal_state.json",
  syncTableName: "portal_sync_state",

  // Tên bảng lưu trữ danh mục ứng dụng (tùy chọn)
  tableName: "applications",

  // Cấu hình tính năng Cloud Sync tự động
  enableSync: true,
  autoFetchOnLoad: true,
  pollIntervalMs: 25000,

  // Câu lệnh SQL tùy chọn nếu muốn tạo thêm bảng portal_sync_state trên Supabase SQL Editor
  schemaSql: `-- SQL TẠO BẢNG ĐỒNG BỘ DỮ LIỆU ĐA THIẾT BỊ CHO CỔNG THÔNG TIN KHOA VI SINH BVĐK ĐỨC GIANG
CREATE TABLE IF NOT EXISTS public.portal_sync_state (
  key TEXT PRIMARY KEY,
  payload JSONB NOT NULL,
  updated_by TEXT DEFAULT 'Admin',
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.portal_sync_state ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public Read Portal Sync" ON public.portal_sync_state;
CREATE POLICY "Public Read Portal Sync"
ON public.portal_sync_state FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Public Write Portal Sync" ON public.portal_sync_state;
CREATE POLICY "Public Write Portal Sync"
ON public.portal_sync_state FOR ALL
TO anon, authenticated
USING (true)
WITH CHECK (true);
`
};

// Đảm bảo có thể truy xuất qua window object
if (typeof window !== 'undefined') {
  window.SUPABASE_CONFIG = SUPABASE_CONFIG;
}
