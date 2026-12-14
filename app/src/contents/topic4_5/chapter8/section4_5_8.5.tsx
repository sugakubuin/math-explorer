import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ProximalPointAndSplitting() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">零点問題の不動点表現を反復すると、収束するでしょうか。鍵は、反復写像が堅非拡大であることです。この章の3つのアルゴリズムは、同じ原理で収束します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">劣勾配法と違って、ここでは刻み幅を固定したままで解に収束します。反復写像が距離を広げず、しかも動いた分だけ不動点に近づくという性質があるからです。</p>
            <p className="leading-relaxed">射影や近接作用素は、この性質をもつ代表例です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">近接点法</h2>
            <p className="leading-relaxed">まず、堅非拡大写像の反復が収束することを示します。</p>

            <ContentBox type="lemma" title="Lemma 8.5-1 (堅非拡大写像の反復)">
                <p><InlineMath math="T : \mathbb{R}^n \to \mathbb{R}^n" /> が堅非拡大で不動点をもつならば、<InlineMath math="z_{k+1} = Tz_k" /> は <InlineMath math="T" /> のある不動点に収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>堅非拡大性は、次の不等式と同値である。</p>
                <BlockMath math="\begin{aligned} &\|Tx - Ty\|^2 + \|(x - Tx) - (y - Ty)\|^2 \\ &\quad \le \|x - y\|^2 \end{aligned}" />
                <p>不動点 <InlineMath math="s" /> に対し <InlineMath math="y = s" /> とすると <InlineMath math="\|z_{k+1} - s\|^2 + \|z_k - z_{k+1}\|^2 \le \|z_k - s\|^2" /> である。よって距離 <InlineMath math="\|z_k - s\|" /> は単調に減り、<InlineMath math="\displaystyle \sum\|z_k - z_{k+1}\|^2 < \infty" /> となる。<InlineMath math="z_k" /> は有界なので、部分列が <InlineMath math="\bar{z}" /> に収束し、<InlineMath math="z_k - Tz_k \to 0" /> と <InlineMath math="T" /> の連続性から <InlineMath math="\bar{z} = T\bar{z}" /> である。<InlineMath math="s = \bar{z}" /> とすると、距離は単調に減り部分列で <InlineMath math="0" /> に近づくので、全体が収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この補題をレゾルベントに適用します。</p>

            <ContentBox type="theorem" title="Theorem 8.5-1 (近接点法の収束)">
                <p><InlineMath math="A" /> を零点をもつ極大単調作用素、<InlineMath math="\gamma > 0" /> とする。<InlineMath math="x_{k+1} = J_{\gamma A}x_k" /> は <InlineMath math="A" /> のある零点に収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="J_{\gamma A}" /> は堅非拡大で（Corollary 7.3-1）、不動点の全体は <InlineMath math="\mathrm{zer}\,A" /> である（Proposition 7.4-2）。Lemma 8.5-1 を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">もっとも簡単な場合で、反復の動きを見ます。</p>

            <ContentBox type="example" title="Example 8.5-1 (絶対値の最小化)">
                <p><InlineMath math="A = \partial|\cdot|" /> では、反復はソフトしきい値処理で、毎回 <InlineMath math="\gamma" /> ずつ <InlineMath math="0" /> に近づく。<InlineMath math="|x_0| \le N\gamma" /> ならば <InlineMath math="N" /> 回以内に最小点 <InlineMath math="0" /> に到達する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">近接点法は、1回の反復で正則化した問題を解くので、それ自体の計算は重いことがあります。しかし理論の基準として重要で、他の方法もこの形に帰着させて解析できます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">前向き後向き分割</h2>
            <p className="leading-relaxed"><InlineMath math="f + g" /> の形で、<InlineMath math="f" /> が滑らか、<InlineMath math="g" /> の近接作用素が計算できる場合を考えます。<InlineMath math="\nabla f" /> には次の性質があります。</p>

            <ContentBox type="lemma" title="Lemma 8.5-2 (余強圧性)">
                <p><InlineMath math="f" /> を <InlineMath math="\mathbb{R}^n" /> 上の微分可能な凸関数で、<InlineMath math="\nabla f" /> が定数 <InlineMath math="L > 0" /> のリプシッツ連続とする。このとき次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &\langle\nabla f(x) - \nabla f(y), x - y\rangle \\ &\quad \ge \frac1L\|\nabla f(x) - \nabla f(y)\|^2 \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>微積分の基本定理とリプシッツ性から <InlineMath math="\varphi(z + h) \le \varphi(z) + \langle\nabla\varphi(z), h\rangle + L\|h\|^2/2" /> が、<InlineMath math="\varphi(z) = f(z) - \langle\nabla f(x), z\rangle" /> に対して成り立つ。<InlineMath math="\varphi" /> は凸で <InlineMath math="\nabla\varphi(x) = 0" /> なので、<InlineMath math="x" /> で最小になる。<InlineMath math="h = -\nabla\varphi(y)/L" /> とすると</p>
                <BlockMath math="\varphi(x) \le \varphi(y) - \frac{\|\nabla\varphi(y)\|^2}{2L}" />
                <p>である。これを <InlineMath math="f" /> で書き直し、<InlineMath math="x" /> と <InlineMath math="y" /> を入れ替えた式と足す。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">余強圧性があると、勾配のステップと近接ステップの組合せが収束します。</p>

            <ContentBox type="theorem" title="Theorem 8.5-2 (前向き後向き分割の収束)">
                <p><InlineMath math="f" /> を Lemma 8.5-2 の関数、<InlineMath math="g \in \Gamma_0(\mathbb{R}^n)" /> とし、<InlineMath math="f + g" /> が最小点をもつとする。<InlineMath math="0 < \gamma < 2/L" /> のとき</p>
                <BlockMath math="x_{k+1} = \mathrm{prox}_{\gamma g}\bigl(x_k - \gamma\nabla f(x_k)\bigr)" />
                <p>は、<InlineMath math="f + g" /> のある最小点に収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S" /> を最小点の集合とすると、Theorem 4.3-1 と Proposition 7.4-2 より、<InlineMath math="S" /> は反復写像の不動点の全体である。<InlineMath math="s \in S" /> をとり、<InlineMath math="\Delta_k = \nabla f(x_k) - \nabla f(s)" /> とする。<InlineMath math="\mathrm{prox}" /> の堅非拡大性と Lemma 8.5-2 より</p>
                <BlockMath math="\begin{aligned} \|x_{k+1} - s\|^2 &\le \|x_k - s\|^2 \\ &\quad - \gamma\Bigl(\frac2L - \gamma\Bigr)\|\Delta_k\|^2 \\ &\quad - \|x_k - x_{k+1} - \gamma\Delta_k\|^2 \end{aligned}" />
                <p>である。よって距離は単調に減り、<InlineMath math="\Delta_k \to 0" />、<InlineMath math="x_k - x_{k+1} \to 0" /> となる。部分列の極限 <InlineMath math="\bar{x}" /> は、連続性より不動点である。<InlineMath math="s = \bar{x}" /> にとり直せば、全体が <InlineMath math="\bar{x}" /> に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">代表的な応用がラッソの解法です。</p>

            <ContentBox type="example" title="Example 8.5-2 (反復ソフトしきい値法)">
                <p><InlineMath math="\|Ax - b\|^2/2 + \lambda\|x\|_1" /> では <InlineMath math="\nabla f = A^\top(Ax - b)" /> で、<InlineMath math="L" /> は <InlineMath math="A^\top A" /> の最大固有値である。反復は、勾配のステップの後にソフトしきい値処理をするもので、ISTA（iterative shrinkage-thresholding algorithm）と呼ばれる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">前向き後向き分割では、滑らかな部分は勾配を使い、尖った部分は近接作用素を使います。それぞれの得意な操作を使い分けるので、多くの応用で効率よく働きます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ダグラス＝ラクフォード分割</h2>
            <p className="leading-relaxed">2つとも滑らかでない場合は、それぞれのレゾルベントを順に使います。</p>

            <ContentBox type="theorem" title="Theorem 8.5-3 (ダグラス＝ラクフォード法の収束)">
                <p><InlineMath math="A, B" /> を極大単調とし、<InlineMath math="0 \in Ax + Bx" /> が解をもつとする。<InlineMath math="\gamma > 0" /> と <InlineMath math="z_0" /> に対し</p>
                <BlockMath math="\begin{aligned} x_k &= J_{\gamma B}z_k, \\ w_k &= J_{\gamma A}(2x_k - z_k), \\ z_{k+1} &= z_k + w_k - x_k \end{aligned}" />
                <p>とすると、<InlineMath math="z_k" /> はある <InlineMath math="\bar{z}" /> に収束し、<InlineMath math="x_k" /> は解 <InlineMath math="J_{\gamma B}\bar{z}" /> に収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="R_A = 2J_{\gamma A} - I" />、<InlineMath math="R_B = 2J_{\gamma B} - I" /> は、レゾルベントの堅非拡大性より非拡大である。反復は <InlineMath math="z_{k+1} = Tz_k" />、<InlineMath math="T = (I + R_AR_B)/2" /> と書ける。非拡大写像 <InlineMath math="N" /> に対し <InlineMath math="(I+N)/2" /> は堅非拡大なので、<InlineMath math="T" /> は堅非拡大である。<InlineMath math="Tz = z" /> は、<InlineMath math="x = J_{\gamma B}z" /> とおくと <InlineMath math="J_{\gamma A}(2x - z) = x" />、すなわち <InlineMath math="x - z \in \gamma Ax" /> かつ <InlineMath math="z - x \in \gamma Bx" /> と同値で、このとき <InlineMath math="x" /> は解である。逆に解 <InlineMath math="x" /> と <InlineMath math="u \in Bx" />、<InlineMath math="-u \in Ax" /> から、不動点 <InlineMath math="z = x + \gamma u" /> ができる。よって Lemma 8.5-1 より <InlineMath math="z_k" /> は収束し、<InlineMath math="J_{\gamma B}" /> の連続性から <InlineMath math="x_k" /> も収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="A = \partial f" />、<InlineMath math="B = \partial g" /> とすると、レゾルベントは近接作用素になります。<InlineMath math="\mathrm{ri}" /> の条件があれば、解は <InlineMath math="f + g" /> の最小点です。</p>

            <ContentBox type="remark" title="加速法">
                <p>前向き後向き分割の関数値の誤差は <InlineMath math="1/k" /> の程度です。直前の2点を外挿する工夫（ネステロフの加速、FISTA）を加えると <InlineMath math="1/k^2" /> になります。反復1回の計算量はほとんど変わりません。</p>
            </ContentBox>
            <p className="leading-relaxed">3つの方法は、問題の滑らかさに応じて使い分けます。次節では、変数を分割して交互に更新する方法を扱います。</p>

            <ContentBox type="note" title="§8.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>堅非拡大写像の反復は、不動点があれば収束する（Lemma 8.5-1）。</li>
                    <li>近接点法は、極大単調作用素の零点に収束する（Theorem 8.5-1）。</li>
                    <li>前向き後向き分割は、刻み幅が <InlineMath math="2/L" /> 未満なら収束する（Theorem 8.5-2）。</li>
                    <li>ダグラス＝ラクフォード法は、2つのレゾルベントだけで解を求める（Theorem 8.5-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
