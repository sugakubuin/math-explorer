import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MintyTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">極大性は、グラフの包含で定義されていて、直接は確かめにくい条件です。ミンティの定理は、これが「<InlineMath math="x + Tx \ni w" /> がいつでも解ける」ことと同じだと述べます。方程式の解の存在定理として使えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">グラフの包含による定義は、具体的な作用素について確かめるのが困難です。特定の方程式がいつでも解けるかという形に直せれば、解析の道具が使えるようになります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">フィッツパトリック関数</h2>
            <p className="leading-relaxed">作用素を凸関数に翻訳すると、前章までの道具が使えます。</p>

            <ContentBox type="definition" title="Definition 7.3-1 (フィッツパトリック関数)">
                <p>グラフが空でない単調作用素 <InlineMath math="T" /> に対し</p>
                <BlockMath math="\begin{aligned} F_T(x,u) = \sup_{(y,v)\in\mathrm{gra}\,T} \bigl(&\langle x, v\rangle + \langle y, u\rangle \\ &- \langle y, v\rangle\bigr) \end{aligned}" />
                <p>を <InlineMath math="T" /> の<b>フィッツパトリック関数（Fitzpatrick function）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.3-1 (恒等作用素)">
                <p><InlineMath math="T = I" /> では、上限の中身は <InlineMath math="\langle x + u, y\rangle - \|y\|^2" /> で、<InlineMath math="y = (x+u)/2" /> で最大になる。よって <InlineMath math="F_I(x,u) = \|x + u\|^2/4" /> である。<InlineMath math="F_I(x,u) - \langle x,u\rangle = \|x - u\|^2/4" /> は非負で、<InlineMath math="u = x" /> のとき <InlineMath math="0" /> になる。</p>
            </ContentBox>
            <p className="leading-relaxed">この例の性質は、極大単調作用素で一般に成り立ちます。</p>

            <ContentBox type="lemma" title="Lemma 7.3-1 (フィッツパトリックの不等式)">
                <p><InlineMath math="T" /> が極大単調ならば、<InlineMath math="F_T \in \Gamma_0(\mathbb{R}^{2n})" /> で、すべての <InlineMath math="(x,u)" /> で <InlineMath math="F_T(x,u) \ge \langle x,u\rangle" /> が成り立つ。等号は <InlineMath math="(x,u) \in \mathrm{gra}\,T" /> のとき、かつそのときに限る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>次の恒等式が成り立つ。</p>
                <BlockMath math="\begin{aligned} &F_T(x,u) - \langle x,u\rangle \\ &\quad = \sup_{(y,v)}\bigl(-\langle x - y, u - v\rangle\bigr) \end{aligned}" />
                <p><InlineMath math="(x,u) \in \mathrm{gra}\,T" /> ならば、単調性より右辺は <InlineMath math="0" /> 以下で、<InlineMath math="(y,v) = (x,u)" /> で <InlineMath math="0" /> になる。<InlineMath math="(x,u) \notin \mathrm{gra}\,T" /> ならば、極大性より右辺は正である。<InlineMath math="F_T" /> はアフィン関数の上限なので下半連続な凸関数で、グラフ上で有限なので真である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">関数への翻訳の利点は、下半連続な凸関数という扱いやすい対象になることです。内積との大小関係が、もとのグラフに点が属するかどうかを判定する手がかりになります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ミンティの定理</h2>

            <ContentBox type="theorem" title="Theorem 7.3-1 (ミンティの定理)">
                <p>単調作用素 <InlineMath math="T" /> が極大単調であることは、<InlineMath math="\mathrm{ran}(I + T) = \mathbb{R}^n" /> と同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>値域が全体とする。<InlineMath math="(x,u)" /> が <InlineMath math="\mathrm{gra}\,T" /> と単調性の不等式を満たせば、<InlineMath math="x + u \in y + Ty" /> となる <InlineMath math="y" /> がある。<InlineMath math="v = x + u - y \in Ty" /> で、<InlineMath math="\langle u - v, x - y\rangle = -\|x - y\|^2 \ge 0" /> より <InlineMath math="y = x" />、<InlineMath math="v = u" /> である。</p>
                <p>逆に <InlineMath math="T" /> を極大単調とする。<InlineMath math="T - w" /> も極大単調なので、<InlineMath math="0 \in \mathrm{ran}(I+T)" /> を示せばよい。</p>
                <BlockMath math="h(x,u) = F_T(x,u) + \frac12(\|x\|^2 + \|u\|^2)" />
                <p>は閉真で <InlineMath math="1" />-強凸なので、最小点 <InlineMath math="(a,b)" /> がある。Theorem 4.5-1 と Theorem 4.3-1 より <InlineMath math="(-a,-b) \in \partial F_T(a,b)" /> である。<InlineMath math="(z,w) \in \mathrm{gra}\,T" /> では <InlineMath math="F_T(z,w) = \langle z,w\rangle" /> なので、劣勾配不等式と <InlineMath math="F_T(a,b) \ge \langle a,b\rangle" /> より</p>
                <BlockMath math="\begin{aligned} \langle z,w\rangle &\ge \langle a,b\rangle - \langle a, z - a\rangle \\ &\quad - \langle b, w - b\rangle \end{aligned}" />
                <p>である。整理すると</p>
                <BlockMath math="\langle z + b, w + a\rangle \ge \|a + b\|^2" />
                <p>となる。右辺は非負なので、極大性より <InlineMath math="(-b,-a) \in \mathrm{gra}\,T" /> である。<InlineMath math="(z,w) = (-b,-a)" /> を代入すると左辺は <InlineMath math="0" /> になるので <InlineMath math="b = -a" /> である。よって <InlineMath math="-a \in Ta" />、すなわち <InlineMath math="0 \in (I+T)a" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">定理を定数倍した作用素に適用すると、次が得られます。</p>

            <ContentBox type="corollary" title="Corollary 7.3-1 (レゾルベント)">
                <p><InlineMath math="T" /> を極大単調、<InlineMath math="\gamma > 0" /> とする。<InlineMath math="J_{\gamma T} = (I + \gamma T)^{-1}" /> は全体で定義された1価写像で、堅非拡大である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\gamma T" /> は極大単調なので、Theorem 7.3-1 より定義域は全体である。<InlineMath math="p \in J_{\gamma T}x" />、<InlineMath math="q \in J_{\gamma T}y" /> とすると、<InlineMath math="x - p \in \gamma Tp" />、<InlineMath math="y - q \in \gamma Tq" /> で、単調性より</p>
                <BlockMath math="\langle (x - p) - (y - q), p - q\rangle \ge 0" />
                <p>となる。すなわち <InlineMath math="\|p - q\|^2 \le \langle x - y, p - q\rangle" /> である。<InlineMath math="x = y" /> なら <InlineMath math="p = q" /> なので1価である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="J_{\gamma T}" /> を <InlineMath math="T" /> の<b>レゾルベント（resolvent）</b>といいます。<InlineMath math="T = N_C" /> のときは射影 <InlineMath math="P_C" /> です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">レゾルベントは、各点に対して値がただ1つに定まる写像です。集合値の対応を扱っていても、恒等写像を加えて逆をとると、性質の良い1価の写像になります。これがアルゴリズムの部品になります。</p>
            <p className="leading-relaxed">射影がその代表例で、距離を広げない性質も同じように受け継がれます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">解の存在定理</h2>
            <p className="leading-relaxed">ミンティの定理から、<InlineMath math="0 \in Tx" /> や <InlineMath math="w \in Tx" /> の解の存在が導けます。</p>

            <ContentBox type="theorem" title="Theorem 7.3-2 (値域に関する存在定理)">
                <p><InlineMath math="T" /> を極大単調とする。<InlineMath math="\mathrm{dom}\,T" /> が有界であるか、<InlineMath math="T" /> が強単調ならば、<InlineMath math="\mathrm{ran}\,T = \mathbb{R}^n" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T - w" /> を考えれば、<InlineMath math="0 \in \mathrm{ran}\,T" /> を示せばよい。<InlineMath math="\varepsilon > 0" /> に対し、Theorem 7.3-1 を <InlineMath math="T/\varepsilon" /> に使うと、<InlineMath math="-\varepsilon x_\varepsilon \in Tx_\varepsilon" /> となる <InlineMath math="x_\varepsilon" /> がある。<InlineMath math="\mathrm{dom}\,T" /> が有界なら <InlineMath math="x_\varepsilon" /> は有界である。<InlineMath math="\mu" />-強単調なら、固定した <InlineMath math="(x_0,u_0) \in \mathrm{gra}\,T" /> との不等式</p>
                <BlockMath math="\begin{aligned} &\langle -\varepsilon x_\varepsilon - u_0, x_\varepsilon - x_0\rangle \\ &\quad \ge \mu\|x_\varepsilon - x_0\|^2 \end{aligned}" />
                <p>から、やはり有界である。部分列で <InlineMath math="x_\varepsilon \to \bar{x}" />（<InlineMath math="\varepsilon \to 0" />）とすると、<InlineMath math="-\varepsilon x_\varepsilon \to 0" /> で、グラフは閉（Proposition 7.2-1）なので <InlineMath math="0 \in T\bar{x}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">有界な定義域をもつ場合の応用を見ます。</p>

            <ContentBox type="example" title="Example 7.3-2 (変分不等式の解)">
                <p><InlineMath math="C" /> を空でないコンパクト凸集合、<InlineMath math="F" /> を単調でリプシッツ連続な写像とする。<InlineMath math="T = F + N_C" /> は極大単調である（後述の Theorem 7.4-1）。定義域は <InlineMath math="C" /> で有界なので、<InlineMath math="0 \in T\bar{x}" /> の解がある。すなわち、すべての <InlineMath math="z \in C" /> で <InlineMath math="\langle F(\bar{x}), z - \bar{x}\rangle \ge 0" /> となる <InlineMath math="\bar{x} \in C" /> が存在する。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="無限次元と偏微分方程式">
                <p>ミンティの定理は、本来ヒルベルト空間で成り立ちます。非線形の楕円型方程式や発展方程式の解の存在は、この定理を使って示されます。非線形半群の理論では、極大単調作用素が生成作用素の役割を果たします。</p>
            </ContentBox>
            <p className="leading-relaxed">ミンティの定理は、極大単調性、可解性、アルゴリズムの3つを結びます。次節では、多くの問題をこの枠組みの零点問題として書き表します。</p>

            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>極大単調作用素は、凸関数 <InlineMath math="F_T \ge \langle x,u\rangle" /> の等号集合である（Lemma 7.3-1）。</li>
                    <li>極大単調性は <InlineMath math="\mathrm{ran}(I+T) = \mathbb{R}^n" /> と同値である（Theorem 7.3-1）。</li>
                    <li>レゾルベントは全体で定義された堅非拡大写像である（Corollary 7.3-1）。</li>
                    <li>定義域が有界か強単調ならば、全射である（Theorem 7.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
