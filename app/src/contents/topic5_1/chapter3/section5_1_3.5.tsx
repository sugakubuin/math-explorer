import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CompactlySupportedDistributionsPaleyWiener() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">緩増加超関数は、無限遠での増大を多項式で抑えた対象でした。この節では、テスト関数の空間を取り替えることで、2 つの別の超関数の空間を導入します。<InlineMath math="C_c^\infty" /> をテスト関数とする <InlineMath math="\mathcal{D}'" /> は、増大の制限がない、最も広い空間です。<InlineMath math="C^\infty" /> をテスト関数とする <InlineMath math="\mathcal{E}'" /> は、コンパクトな台をもつ超関数の空間になります。3 つの空間の包含関係 <InlineMath math="\mathcal{E}' \subset \mathcal{S}' \subset \mathcal{D}'" /> を示し、台と特異台を定義します。最後に、コンパクト台の超関数のフーリエ変換が、指数型の整関数になることを述べる、ペイリー＝ウィーナー＝シュワルツの定理を証明します。</p>

            <p className="leading-relaxed"><InlineMath math="\mathcal{D} = C_c^\infty(\mathbb{R}^n)" />、<InlineMath math="\mathcal{E} = C^\infty(\mathbb{R}^n)" /> と書き、<InlineMath math="\mathcal{D}_K" /> でコンパクト集合 <InlineMath math="K" /> に台をもつ <InlineMath math="\mathcal{D}" /> の元の全体を表します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">3 つの超関数の空間</h2>

            <ContentBox type="definition" title={<span>Definition 3.5-1 (<InlineMath math="\mathcal{D}'" /> と <InlineMath math="\mathcal{E}'" />)</span>}>
                <p><InlineMath math="\mathcal{E}" /> に、セミノルム <InlineMath math="\displaystyle q_{R, m}(\varphi) = \displaystyle \sup_{|x| \le R,\ |\alpha| \le m}|\partial^\alpha\varphi(x)|" />（<InlineMath math="R, m \ge 0" />）で定まる位相を与える。<InlineMath math="\mathcal{E}" /> 上の連続な線形汎関数の空間を <InlineMath math="\mathcal{E}'(\mathbb{R}^n)" /> とする。また、<InlineMath math="\mathcal{D}" /> 上の線形汎関数 <InlineMath math="T" /> が<b>超関数</b>であるとは、各コンパクト集合 <InlineMath math="K" /> に対し、ある <InlineMath math="C" /> と <InlineMath math="m" /> が存在して、次が成り立つことをいい、その全体を <InlineMath math="\mathcal{D}'(\mathbb{R}^n)" /> とする。</p>
                <BlockMath math="|\langle T, \varphi\rangle| \le C\sum_{|\alpha| \le m}\sup|\partial^\alpha\varphi| \qquad (\varphi \in \mathcal{D}_K)" />
            </ContentBox>

            <ContentBox type="example" title={<span>Example 3.5-1 (<InlineMath math="\mathcal{D}'" /> に属して <InlineMath math="\mathcal{S}'" /> に属さない例)</span>}>
                <p>局所可積分な関数 <InlineMath math="f" /> は、すべて <InlineMath math="\mathcal{D}'" /> の元 <InlineMath math="T_f" /> を定める。<InlineMath math="f(x) = e^{x^2}" /> は、<InlineMath math="\mathcal{D}'(\mathbb{R})" /> に属するが、<InlineMath math="\mathcal{S}'" /> には属さない。実際、<InlineMath math="\varphi(x) = e^{-x^2/2} \in \mathcal{S}" /> に対し <InlineMath math="\displaystyle \int e^{x^2}\varphi\, dx = \infty" /> で、<InlineMath math="\varphi_k = \chi_k\varphi \to \varphi" />（<InlineMath math="\mathcal{S}" /> で）だが <InlineMath math="\langle T_f, \varphi_k\rangle = \displaystyle \int\chi_ke^{x^2/2}\, dx \to \infty" /> なので、連続な拡張がない。<InlineMath math="\delta_a" /> は、<InlineMath math="\mathcal{E}'" /> の元である。</p>
            </ContentBox>

            <p className="leading-relaxed">3 つの超関数の空間は、互いに包含関係で結ばれています。次の命題が、その関係を与えます。</p>

            <ContentBox type="proposition" title="Proposition 3.5-1 (包含関係)">
                <p>包含 <InlineMath math="\mathcal{D} \subset \mathcal{S} \subset \mathcal{E}" /> は、連続で、各空間は次の空間で稠密である。このため、制限写像により、<InlineMath math="\mathcal{E}' \subset \mathcal{S}' \subset \mathcal{D}'" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathcal{S}" /> のセミノルムは、<InlineMath math="\mathcal{E}" /> のセミノルムを、定数倍で押さえる（<InlineMath math="q_{R, m}(\varphi) \le \sum p_{0, \beta}(\varphi)" />）ので、<InlineMath math="\mathcal{S} \to \mathcal{E}" /> は連続である。<InlineMath math="\mathcal{D} \to \mathcal{S}" /> の連続性は、<InlineMath math="\mathcal{D}_K" /> 上でセミノルム <InlineMath math="p_{\alpha, \beta}" /> が、<InlineMath math="\sup|\partial^\beta\varphi|" /> の定数倍で評価されることから従う。<InlineMath math="\mathcal{D}" /> が <InlineMath math="\mathcal{S}" /> で稠密であることは Proposition 3.1-2 で、<InlineMath math="\mathcal{S}" />（したがって <InlineMath math="\mathcal{D}" />）が <InlineMath math="\mathcal{E}" /> で稠密であることは、<InlineMath math="\chi_R\varphi \to \varphi" />（<InlineMath math="\mathcal{E}" /> で、<InlineMath math="\varphi \in \mathcal{E}" />）による。連続な汎関数を稠密な部分空間へ制限する写像は、稠密性により単射なので、<InlineMath math="\mathcal{E}' \to \mathcal{S}' \to \mathcal{D}'" /> は単射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">包含関係が真の包含であることを、デルタ関数、定数関数、<InlineMath math="e^{x^2}" /> で確かめます。</p>

            <ContentBox type="example" title="Example 3.5-2 (空間の包含の例)">
                <p><InlineMath math="\delta_0 \in \mathcal{E}'" />、<InlineMath math="1 \in \mathcal{S}' \setminus \mathcal{E}'" />（定数関数は、台がコンパクトでない）、<InlineMath math="e^{x^2} \in \mathcal{D}' \setminus \mathcal{S}'" /> である。<InlineMath math="1 \notin \mathcal{E}'" /> は、<InlineMath math="\varphi_k(x) = \chi(x - k)" />（<InlineMath math="\chi \in \mathcal{D}" />、<InlineMath math="\int\chi = 1" />）が、<InlineMath math="q_{R, m}" /> では <InlineMath math="k > R + 2" /> で 0 だが、<InlineMath math="\langle 1, \varphi_k\rangle = 1" /> であることから分かる。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">台と特異台</h2>

            <ContentBox type="definition" title="Definition 3.5-2 (台と特異台)">
                <p><InlineMath math="T \in \mathcal{D}'" /> の<b>台</b>（support）<InlineMath math="\operatorname{supp}T" /> を、<InlineMath math="T" /> が 0 である最大の開集合 <InlineMath math="U" />（<InlineMath math="\langle T, \varphi\rangle = 0" />、<InlineMath math="\varphi \in \mathcal{D}" />、<InlineMath math="\operatorname{supp}\varphi \subset U" />）の補集合と定める。<InlineMath math="T" /> の<b>特異台</b>（singular support）<InlineMath math="\operatorname{sing\,supp}T" /> を、<InlineMath math="T" /> が <InlineMath math="C^\infty" /> 関数に等しい最大の開集合の補集合と定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-3 (台と特異台の例)">
                <p><InlineMath math="\operatorname{supp}\delta_a = \{a\}" />、<InlineMath math="\operatorname{sing\,supp}\delta_a = \{a\}" /> である。ヘヴィサイド関数 <InlineMath math="H" /> では、<InlineMath math="\operatorname{supp}H = [0, \infty)" />、<InlineMath math="\operatorname{sing\,supp}H = \{0\}" /> である。<InlineMath math="\mathrm{pv}\,(1/x)" /> は、<InlineMath math="x \ne 0" /> で滑らかな関数 <InlineMath math="1/x" /> に等しいので <InlineMath math="\operatorname{sing\,supp} = \{0\}" /> であり、台は、<InlineMath math="\mathbb{R}" /> 全体である（<InlineMath math="\varphi" /> を原点のまわりの正の関数の導関数にとれば <InlineMath math="\langle\mathrm{pv}\,x^{-1}, \varphi\rangle \ne 0" />）。</p>
            </ContentBox>

            <p className="leading-relaxed">台がコンパクトであることは、<InlineMath math="\mathcal{E}'" /> の特徴づけを与えます。次の命題で、これを示します。</p>

            <ContentBox type="proposition" title={<span>Proposition 3.5-2 (<InlineMath math="\mathcal{E}'" /> とコンパクト台)</span>}>
                <p><InlineMath math="T \in \mathcal{D}'" /> について、<InlineMath math="T" /> が <InlineMath math="\mathcal{E}'" /> に属する（<InlineMath math="\mathcal{E}'" /> の元の制限である）ための必要十分条件は、<InlineMath math="\operatorname{supp}T" /> がコンパクトであることである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T \in \mathcal{E}'" /> とする。<InlineMath math="\mathcal{E}'" /> の連続性により、ある <InlineMath math="R, m, C" /> があって <InlineMath math="|\langle T, \varphi\rangle| \le Cq_{R, m}(\varphi)" /> である。<InlineMath math="\operatorname{supp}\varphi \subset \{|x| > R\}" /> ならば <InlineMath math="\langle T, \varphi\rangle = 0" /> で、<InlineMath math="\operatorname{supp}T \subset \{|x| \le R\}" /> である。逆に、<InlineMath math="\operatorname{supp}T" /> がコンパクトで、<InlineMath math="\chi \in \mathcal{D}" /> が <InlineMath math="\operatorname{supp}T" /> の近傍で <InlineMath math="1" /> とすると、<InlineMath math="\langle\tilde{T}, \varphi\rangle = \langle T, \chi\varphi\rangle" /> は、<InlineMath math="\mathcal{E}" /> 上の汎関数で、<InlineMath math="\operatorname{supp}\chi" /> に対する <InlineMath math="\mathcal{D}'" /> の評価により、<InlineMath math="\mathcal{E}" /> で連続である。<InlineMath math="\varphi \in \mathcal{D}" /> で、<InlineMath math="(1 - \chi)\varphi" /> の台が <InlineMath math="\operatorname{supp}T" /> と交わらないので、<InlineMath math="\tilde{T}" /> は <InlineMath math="T" /> の拡張である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ペイリー＝ウィーナー＝シュワルツの定理</h2>

            <p className="leading-relaxed">コンパクト台をもつ超関数の変換は、実軸で緩増加なだけでなく、複素平面全体に解析的に拡張されます。</p>

            <ContentBox type="theorem" title="Theorem 3.5-1 (ペイリー＝ウィーナー＝シュワルツ)">
                <p><InlineMath math="T \in \mathcal{E}'(\mathbb{R}^n)" />、<InlineMath math="\operatorname{supp}T \subset \{|x| \le R\}" /> とする。このとき、<InlineMath math="\hat{T}(\xi) = \langle T_x, e^{-ix \cdot \xi}\rangle" /> は、<InlineMath math="\mathbb{C}^n" /> 全体の整関数 <InlineMath math="\hat{T}(\zeta)" /> に拡張され、ある <InlineMath math="C, N" /> があって、次が成り立つ。</p>
                <BlockMath math="|\hat{T}(\zeta)| \le C(1 + |\zeta|)^N e^{R\,|\operatorname{Im}\zeta|} \qquad (\zeta \in \mathbb{C}^n)" />
                <p>逆に（<InlineMath math="n = 1" /> の場合）、この形の評価をもつ整関数は、<InlineMath math="\operatorname{supp}T \subset [-R, R]" /> の <InlineMath math="T \in \mathcal{E}'(\mathbb{R})" /> のフーリエ変換である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>順方向</b>：<InlineMath math="\hat{T}(\zeta) = \langle T_x, \chi(x)e^{-ix \cdot \zeta}\rangle" /> とおく。ここで <InlineMath math="\chi \in \mathcal{D}" /> は、<InlineMath math="\{|x| \le R\}" /> の近傍で <InlineMath math="1" /> とする。<InlineMath math="\zeta" /> について整であることは、<InlineMath math="\zeta" /> での差分商が <InlineMath math="\mathcal{E}" /> で収束することと、<InlineMath math="T" /> の連続性から従う。評価のため、<InlineMath math="\zeta" /> ごとに <InlineMath math="\delta = 1/(1 + |\zeta|)" /> とし、<InlineMath math="\chi_\zeta" /> を、<InlineMath math="\{|x| \le R + \delta/2\}" /> で <InlineMath math="1" />、<InlineMath math="\{|x| \ge R + \delta\}" /> で <InlineMath math="0" /> で、<InlineMath math="|\partial^\alpha\chi_\zeta| \le C_\alpha\delta^{-|\alpha|}" /> を満たすものとする。<InlineMath math="\mathcal{E}'" /> の評価 <InlineMath math="|\langle T, \varphi\rangle| \le Cq_{R + 1, m}(\varphi)" /> に <InlineMath math="\varphi = \chi_\zeta e^{-ix \cdot \zeta}" /> を代入し、ライプニッツの法則を使うと、<InlineMath math="|\partial^\alpha\varphi| \le C(1 + |\zeta|)^{m}e^{(R + \delta)|\operatorname{Im}\zeta|}" /> で、<InlineMath math="e^{\delta|\operatorname{Im}\zeta|} \le e" /> なので、主張の評価を得る。</p>
                <p className="mt-2"><b>逆方向</b>（<InlineMath math="n = 1" />）：<InlineMath math="F" /> をその評価をもつ整関数とする。<InlineMath math="F|_{\mathbb{R}}" /> は多項式増大なので、<InlineMath math="F|_{\mathbb{R}} = \hat{T}" /> となる <InlineMath math="T \in \mathcal{S}'" /> がある。<InlineMath math="\varphi \in \mathcal{D}" />、<InlineMath math="\operatorname{supp}\varphi \subset [R + \varepsilon, \infty)" /> とする。<InlineMath math="\langle T, \varphi\rangle = \dfrac{1}{2\pi}\displaystyle \int F(\xi)\hat{\varphi}(-\xi)\, d\xi" /> で、<InlineMath math="\hat{\varphi}(-\zeta) = \displaystyle \int\varphi(x)e^{ix\zeta}\, dx" />（<InlineMath math="\zeta = \xi + i\tau" />、<InlineMath math="\tau > 0" />）は、<InlineMath math="|\hat{\varphi}(-\zeta)| \le C_M(1 + |\xi|)^{-M}(1 + \tau)^Me^{-(R + \varepsilon)\tau}" /> を満たす（部分積分を <InlineMath math="M" /> 回行う）。コーシーの積分定理で、積分路を <InlineMath math="\mathbb{R}" /> から <InlineMath math="\mathbb{R} + i\tau" /> に移すと、評価 <InlineMath math="|F| \le C(1 + |\zeta|)^Ne^{R\tau}" /> から、積分は、<InlineMath math="C'(1 + \tau)^{N + M}e^{-\varepsilon\tau}" /> 以下で、<InlineMath math="\tau \to \infty" /> で 0 に近づく。よって <InlineMath math="\langle T, \varphi\rangle = 0" /> である。<InlineMath math="(-\infty, -R - \varepsilon]" /> に台をもつ <InlineMath math="\varphi" /> でも同様（<InlineMath math="\tau < 0" /> に移す）で、一般の台が <InlineMath math="\{|x| > R\}" /> に入る <InlineMath math="\varphi" /> は、1 の分割で、この 2 つに分けられる。したがって <InlineMath math="\operatorname{supp}T \subset [-R, R]" /> である。<InlineMath math="n \ge 2" /> の逆方向は、各方向について同様に示される（ここでは省略する）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 3.5-1 の評価を、デルタ関数と区間の指示関数で確かめます。</p>

            <ContentBox type="example" title="Example 3.5-4 (デルタと区間の指示関数)">
                <p><InlineMath math="T = \delta_a" /> では、<InlineMath math="\hat{T}(\zeta) = e^{-ia\zeta}" /> で、<InlineMath math="|e^{-ia\zeta}| = e^{a\operatorname{Im}\zeta} \le e^{|a||\operatorname{Im}\zeta|}" /> なので、<InlineMath math="R = |a|" /> で、定理の評価が成り立つ。<InlineMath math="T = \mathbf{1}_{[-1, 1]}" />（<InlineMath math="R = 1" />）では、<InlineMath math="\hat{T}(\zeta) = \dfrac{2\sin\zeta}{\zeta}" /> は整関数で、<InlineMath math="\zeta = i\tau" /> では <InlineMath math="\dfrac{2\sinh\tau}{\tau} \approx \dfrac{e^\tau}{\tau}" /> であり、評価 <InlineMath math="C(1 + |\zeta|)^Ne^{|\operatorname{Im}\zeta|}" /> に収まる。<InlineMath math="\hat{T}(0) = 2" /> は、<InlineMath math="\int T = 2" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-5 (台がコンパクトでない場合)">
                <p><InlineMath math="\hat{\delta_0} = 1" /> は、<InlineMath math="R = 0" /> の評価 <InlineMath math="|\hat{T}| \le C" /> を満たす。一方、<InlineMath math="f(x) = e^{-x^2/2}" /> は、台がコンパクトでなく、<InlineMath math="\hat{f}(\zeta) = \sqrt{2\pi}\,e^{-\zeta^2/2}" /> は、<InlineMath math="\zeta = i\tau" /> で <InlineMath math="\sqrt{2\pi}\,e^{\tau^2/2}" /> と、指数型を超えて増大する。台がコンパクトであることは、変換の増大が指数型であることと、同値である。</p>
            </ContentBox>

            <p className="leading-relaxed">定理の系として、コンパクト台の関数は、変換が実軸上のある開集合で 0 になれないことが分かります。</p>

            <ContentBox type="corollary" title="Corollary 3.5-1 (一意性)">
                <p><InlineMath math="T \in \mathcal{E}'(\mathbb{R})" /> で、<InlineMath math="\hat{T}" /> が、実軸のある空でない開区間上で 0 ならば、<InlineMath math="T = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\hat{T}" /> は、整関数（Theorem 3.5-1）なので、実軸上の区間で 0 なら、すべての <InlineMath math="\zeta" /> で 0 である（一致の定理）。よって <InlineMath math="\hat{T}|_{\mathbb{R}} = 0" /> で、<InlineMath math="T = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">台がコンパクトな関数のフーリエ変換は、どんな区間でも恒等的に 0 にはなれません。Corollary 3.5-1 の帰結として、この不確定性の一例を見ます。</p>

            <ContentBox type="example" title="Example 3.5-6 (不確定性の一例)">
                <p><InlineMath math="f \in L^1(\mathbb{R})" /> で、台がコンパクトとする。<InlineMath math="\hat{f}" /> が、<InlineMath math="[1, 2]" /> で 0 なら <InlineMath math="f = 0" /> である。したがって、有限な区間に台をもつ関数と、有限な区間に台をもつ変換をもつ関数は、同時には存在しない（0 を除く）。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、3 つの空間の双対性と、この節で扱わなかった定理について述べます。</p>

            <ContentBox type="remark" title="空間の双対性と他の定理">
                <p><InlineMath math="\mathcal{D}'" />、<InlineMath math="\mathcal{S}'" />、<InlineMath math="\mathcal{E}'" /> は、<InlineMath math="\mathcal{D}" />、<InlineMath math="\mathcal{S}" />、<InlineMath math="\mathcal{E}" /> の双対で、超関数の理論の全体像を与えます。<InlineMath math="\mathcal{E}'" /> の元どうしの畳み込みは、台の和がコンパクトなので、常に定義でき、<InlineMath math="\mathcal{E}'" /> は、畳み込みを積とする代数になります。また、<InlineMath math="L^2" /> 版のペイリー＝ウィーナーの定理は、<InlineMath math="L^2" /> の関数で台が <InlineMath math="[-R, R]" /> に入るものの変換が、実軸上で <InlineMath math="L^2" /> な、<InlineMath math="R" /> 型の整関数であることを述べます。この定理は、標本化定理の背景にあります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、<InlineMath math="\mathcal{D}'" />、<InlineMath math="\mathcal{S}'" />、<InlineMath math="\mathcal{E}'" /> の関係と、コンパクト台とフーリエ変換の解析性の対応を確かめました。</p>

            <ContentBox type="note" title="§3.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathcal{E}' \subset \mathcal{S}' \subset \mathcal{D}'" /> で、<InlineMath math="\mathcal{E}'" /> は、台がコンパクトな超関数の空間である（Proposition 3.5-1、Proposition 3.5-2）。</li>
                    <li>台と特異台が定義され、<InlineMath math="\delta" /> や <InlineMath math="H" />、<InlineMath math="\mathrm{pv}\,(1/x)" /> で計算できる（Definition 3.5-2）。</li>
                    <li>コンパクト台の超関数のフーリエ変換は、指数型 <InlineMath math="R" /> の整関数で、逆も成り立つ（Theorem 3.5-1）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
