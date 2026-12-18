// components/layout/SeoContentGuide.jsx
// Cẩm nang tra cứu địa giới hành chính, căn cứ pháp lý (vbpl.vn), thủ tục doanh nghiệp/cá nhân & FAQ (SEO/GEO/AEO)
import { useState } from 'react';
import { Scale, Search, Building2, FileCheck2, MapPin, HelpCircle, ChevronDown, ExternalLink } from 'lucide-react';

const FAQS_VI = [
  {
    q: 'Doanh nghiệp có bắt buộc phải đổi giấy phép kinh doanh ngay khi xã sáp nhập không?',
    a: 'Không bắt buộc phải đổi ngay lập tức. Doanh nghiệp và hộ kinh doanh vẫn tiếp tục sử dụng Giấy chứng nhận đăng ký hiện tại; việc cập nhật địa chỉ hành chính mới được khuyến khích thực hiện đồng thời khi phát sinh thay đổi nội dung đăng ký khác hoặc khi đồng bộ thông tin hóa đơn, hồ sơ đấu thầu.',
  },
  {
    q: 'Người dân có cần đổi căn cước công dân hoặc sổ đỏ khi địa danh hành chính thay đổi?',
    a: 'Các loại giấy tờ đã cấp theo địa giới cũ (CCCD, Giấy chứng nhận quyền sử dụng đất, giấy khai sinh, hộ tịch) vẫn giữ nguyên giá trị pháp lý cho đến khi hết hạn hoặc khi công dân chủ động làm thủ tục cấp đổi, chuyển nhượng tài sản.',
  },
  {
    q: 'Tại sao dữ liệu của tôi không tìm thấy trong kết quả tra cứu?',
    a: 'Một số xã/phường giữ nguyên tên gọi hoặc không thuộc diện sáp nhập trong đợt sắp xếp, hoặc tên gọi cũ trên giấy tờ có cách viết khác (ví dụ thị trấn/phường cũ). Bạn nên thử tính năng Tìm nhanh (Quick Search) bằng từ khóa ngắn tên xã/phường để hệ thống gợi ý chính xác.',
  },
  {
    q: 'Làm sao để biết xã, phường của tôi có thuộc diện sáp nhập không?',
    a: 'Bạn chọn chế độ Cũ → Mới, điền Tỉnh/Huyện/Xã cũ trên bảng tra cứu phía trên (hoặc gõ thẳng vào ô Tìm nhanh). Nếu xã/phường thuộc diện hợp nhất hoặc đổi tên, hệ thống sẽ hiển thị tên đơn vị mới và thông tin đối chiếu.',
  },
  {
    q: 'Có thể tra cứu ngược từ đơn vị hành chính mới sang địa danh cũ không?',
    a: 'Có. Sapnhap.org hỗ trợ tra cứu 2 chiều: từ địa chỉ cũ sang địa chỉ mới và từ tên đơn vị hành chính mới (chế độ Mới → Cũ) để xem lại đầy đủ các xã/phường cũ đã hợp nhất thành.',
  },
  {
    q: 'Các văn bản pháp luật nào quy định về sáp nhập đơn vị hành chính 2025?',
    a: 'Việc sắp xếp thực hiện theo Nghị quyết số 35/2023/UBTVQH15, Kết luận số 48-KL/TW của Bộ Chính trị cùng hệ thống các Nghị quyết chuyên biệt cho 34 tỉnh, thành phố của Ủy ban Thường vụ Quốc hội có hiệu lực đồng bộ từ 01/07/2025 (tra cứu toàn văn tại Cổng dữ liệu Quốc gia vbpl.vn).',
  },
];

export function SeoContentGuide({ lang = 'vi' }) {
  const [openIdx, setOpenIdx] = useState(0);

  if (lang === 'en') {
    return (
      <section
        className="max-w-[1200px] w-full mx-auto px-4 pb-8"
        aria-label="Administrative Merger Guide & Legal References"
      >
        <div className="panel p-6 md:p-8 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-[var(--color-text-primary)] mb-2">
              Vietnam Administrative Unit Merger Guide (2025)
            </h2>
            <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
              Effective July 1, 2025, Vietnam streamlined its administrative structure to 34 provinces/municipalities and reorganized commune-level units. Use the two-way lookup tool above to convert old addresses to new official designations.
            </p>
          </div>
          <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-4 text-sm text-[var(--color-text-secondary)]">
            <strong className="text-[var(--color-text-primary)] block mb-1">Official Legal Sources:</strong>
            National Database of Legal Documents (Government Portal):{' '}
            <a href="https://vbpl.vn" target="_blank" rel="noopener noreferrer" className="text-[var(--color-accent)] underline">
              https://vbpl.vn
            </a>
            {' '}· General Statistics Office &amp; Ministry of Home Affairs.
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className="max-w-[1200px] w-full mx-auto px-4 pb-8"
      aria-label="Cẩm nang tra cứu địa giới hành chính và thủ tục sau sáp nhập"
    >
      <div className="panel p-6 md:p-8 space-y-7">

        {/* KHỐI 1: TỔNG QUAN & CĂN CỨ PHÁP LÝ (E-E-A-T & vbpl.vn) */}
        <div className="space-y-3">
          <h2 className="text-lg md:text-xl font-bold text-[var(--color-text-primary)] flex items-center gap-2">
            <Scale size={20} className="text-[var(--color-accent)] shrink-0" />
            <span>Tổng Quan &amp; Nguồn Dữ Liệu Tra Cứu Địa Giới Hành Chính 2025</span>
          </h2>
          <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
            Từ ngày <strong>01/07/2025</strong>, Việt Nam triển khai sắp xếp lại bộ máy hành chính quy mô lớn trên toàn quốc (từ 63–64 tỉnh thành hợp nhất thành <strong>34 tỉnh, thành phố trực thuộc Trung ương</strong> và tinh gọn các đơn vị cấp xã). Công cụ <strong>Sapnhap.org</strong> hỗ trợ người dân, văn phòng công chứng và doanh nghiệp <strong>tra cứu địa giới hành chính</strong>, <strong>tra cứu địa chỉ trước và sau sáp nhập</strong> nhanh chóng, chính xác.
          </p>

          <div className="rounded-xl border border-[var(--color-accent)]/30 bg-[var(--color-accent-light)]/40 p-4 md:p-5 space-y-2">
            <h3 className="text-sm md:text-base font-semibold text-[var(--color-text-primary)]">
              Căn cứ pháp lý &amp; Nguồn dữ liệu chính thống từ Chính phủ
            </h3>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-[var(--color-text-secondary)]">
              <li>
                <strong>Cơ sở dữ liệu Quốc gia về Văn bản Pháp luật (Chính phủ):</strong>{' '}
                <a
                  href="https://vbpl.vn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-accent)] font-semibold hover:underline inline-flex items-center gap-1"
                >
                  https://vbpl.vn <ExternalLink size={13} />
                </a>{' '}
                — nơi tra cứu toàn văn Nghị quyết số <strong>35/2023/UBTVQH15</strong>, Kết luận số <strong>48-KL/TW</strong> và hệ thống Nghị quyết sắp xếp đơn vị hành chính giai đoạn 2023–2025 của Ủy ban Thường vụ Quốc hội.
              </li>
              <li>
                <strong>Cơ quan quản lý &amp; danh mục gốc:</strong> Bộ Nội vụ, Tổng cục Thống kê (danh mục mã đơn vị hành chính Việt Nam áp dụng đồng bộ từ 01/07/2025).
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-[var(--color-border)]" />

        {/* KHỐI 2: HƯỚNG DẪN TRA CỨU */}
        <div className="space-y-3">
          <h2 className="text-lg md:text-xl font-bold text-[var(--color-text-primary)] flex items-center gap-2">
            <Search size={20} className="text-[var(--color-accent)] shrink-0" />
            <span>Cách Tra Cứu Địa Chỉ Trước Và Sau Sáp Nhập Trên Sapnhap.org</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-4 space-y-2">
              <h3 className="text-sm md:text-base font-semibold text-[var(--color-text-primary)]">
                1. Tra cứu xuôi (Địa chỉ cũ → Địa chỉ mới)
              </h3>
              <p className="text-sm text-[var(--color-text-secondary)]">
                Dùng khi đối chiếu thông tin trên CCCD, Sổ đỏ hoặc Giấy phép kinh doanh cũ sang tên phường/xã/tỉnh mới.
              </p>
              <ol className="list-decimal pl-5 space-y-1 text-sm text-[var(--color-text-secondary)]">
                <li>Chọn <strong>Tỉnh/Thành phố</strong>, <strong>Quận/Huyện</strong> và <strong>Xã/Phường cũ</strong>.</li>
                <li>Nhấn <strong>Tra Cứu</strong> để xem tên đơn vị mới và lịch sử hợp nhất.</li>
              </ol>
            </div>
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-4 space-y-2">
              <h3 className="text-sm md:text-base font-semibold text-[var(--color-text-primary)]">
                2. Tra cứu ngược &amp; Tìm nhanh (Quick Search)
              </h3>
              <p className="text-sm text-[var(--color-text-secondary)]">
                Tối ưu cho văn phòng công chứng, ngân hàng, kế toán viên cần tra cứu địa giới hành chính liên tục.
              </p>
              <ol className="list-decimal pl-5 space-y-1 text-sm text-[var(--color-text-secondary)]">
                <li>Chọn tab <strong>Mới → Cũ</strong> để xem xã/phường mới gộp từ những đơn vị cũ nào.</li>
                <li>Hoặc chọn <strong>Tìm nhanh</strong> và gõ trực tiếp tên xã/phường cần kiểm tra.</li>
              </ol>
            </div>
          </div>
        </div>

        <hr className="border-[var(--color-border)]" />

        {/* KHỐI 3 & 4: THỦ TỤC DOANH NGHIỆP & GIẤY TỜ CÁ NHÂN */}
        <div className="space-y-3">
          <h2 className="text-lg md:text-xl font-bold text-[var(--color-text-primary)] flex items-center gap-2">
            <FileCheck2 size={20} className="text-[var(--color-accent)] shrink-0" />
            <span>Tác Động Đến Hồ Sơ Doanh Nghiệp &amp; Giấy Tờ Cá Nhân</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-4 space-y-2">
              <h3 className="text-sm md:text-base font-semibold text-[var(--color-text-primary)] flex items-center gap-1.5">
                <Building2 size={16} className="text-[var(--color-accent)] shrink-0" />
                <span>Hướng dẫn cập nhật hồ sơ doanh nghiệp</span>
              </h3>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-[var(--color-text-secondary)]">
                <li>
                  <strong>Giấy phép kinh doanh:</strong> Không bắt buộc đổi ngay lập tức khi xã/phường sáp nhập; doanh nghiệp có thể kết hợp cập nhật khi làm thủ tục thay đổi nội dung đăng ký khác.
                </li>
                <li>
                  <strong>Mã số thuế &amp; Hóa đơn điện tử:</strong> Cơ quan thuế tự động đồng bộ địa danh hành chính mới theo CSDL quốc gia. Doanh nghiệp nên tra cứu tên phường/xã, tỉnh mới để rà soát thông tin xuất hóa đơn và hợp đồng mới.
                </li>
              </ul>
            </div>
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-4 space-y-2">
              <h3 className="text-sm md:text-base font-semibold text-[var(--color-text-primary)]">
                Tác động đến giấy tờ cá nhân (CCCD, Sổ đỏ)
              </h3>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-[var(--color-text-secondary)]">
                <li>
                  <strong>Giá trị pháp lý:</strong> Căn cước công dân (CCCD), Giấy chứng nhận quyền sử dụng đất (Sổ đỏ), Giấy khai sinh đã cấp theo địa danh cũ <strong>vẫn giữ nguyên hiệu lực</strong> cho đến khi hết hạn.
                </li>
                <li>
                  <strong>Khi nào cần điều chỉnh:</strong> Công dân chủ động cập nhật khi có nhu cầu cấp đổi hoặc khi thực hiện giao dịch mua bán, chuyển nhượng bất động sản, vay vốn ngân hàng.
                </li>
              </ul>
            </div>
          </div>
        </div>

        <hr className="border-[var(--color-border)]" />

        {/* KHỐI 5: DANH SÁCH ĐỊA PHƯƠNG */}
        <div className="space-y-3">
          <h2 className="text-lg md:text-xl font-bold text-[var(--color-text-primary)] flex items-center gap-2">
            <MapPin size={20} className="text-[var(--color-accent)] shrink-0" />
            <span>Danh Sách Các Đơn Vị Hành Chính Thay Đổi Tên Gọi Theo Địa Phương</span>
          </h2>
          <p className="text-sm text-[var(--color-text-secondary)]">
            Xem danh sách chi tiết tên gọi mới, diện tích và dân số sau đợt sắp xếp đơn vị hành chính từ 01/07/2025:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <a
              href="/blog/cac-tinh-thanh-pho-viet-nam"
              className="block rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-3.5 hover:border-[var(--color-accent)] transition-colors no-underline"
            >
              <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">34 Tỉnh Thành Mới</h3>
              <span className="text-xs text-[var(--color-text-muted)]">Tra cứu sáp nhập tỉnh toàn quốc →</span>
            </a>
            <a
              href="/blog/danh-sach-xa-phuong-thanh-pho-ha-noi-viet-nam-2025"
              className="block rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-3.5 hover:border-[var(--color-accent)] transition-colors no-underline"
            >
              <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">TP. Hà Nội</h3>
              <span className="text-xs text-[var(--color-text-muted)]">126 xã, phường mới năm 2025 →</span>
            </a>
            <a
              href="/blog/danh-sach-xa-phuong-ho-chi-minh-2025"
              className="block rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-3.5 hover:border-[var(--color-accent)] transition-colors no-underline"
            >
              <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">TP. Hồ Chí Minh</h3>
              <span className="text-xs text-[var(--color-text-muted)]">168 phường, xã &amp; Quận 2 cũ →</span>
            </a>
            <a
              href="/blog/da-nang"
              className="block rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-3.5 hover:border-[var(--color-accent)] transition-colors no-underline"
            >
              <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">TP. Đà Nẵng</h3>
              <span className="text-xs text-[var(--color-text-muted)]">94 phường, xã &amp; hợp nhất Quảng Nam →</span>
            </a>
          </div>
        </div>

        <hr className="border-[var(--color-border)]" />

        {/* KHỐI 6: FAQ */}
        <div className="space-y-3">
          <h2 className="text-lg md:text-xl font-bold text-[var(--color-text-primary)] flex items-center gap-2">
            <HelpCircle size={20} className="text-[var(--color-accent)] shrink-0" />
            <span>Câu Hỏi Thường Gặp Về Tra Cứu Sáp Nhập (FAQ)</span>
          </h2>
          <div className="space-y-2.5">
            {FAQS_VI.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 font-semibold text-sm text-[var(--color-text-primary)] cursor-pointer hover:text-[var(--color-accent)] transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={16}
                      className={`shrink-0 text-[var(--color-accent)] transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-3.5 pt-2 text-sm text-[var(--color-text-secondary)] border-t border-[var(--color-border)] leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
