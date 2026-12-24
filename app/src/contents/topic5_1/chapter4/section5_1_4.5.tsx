import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigH45 } from '../figures/Figures';

export default function HardySpaceH1AndBMO() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">§4.2 で見たように、ヒルベルト変換は <InlineMath math="L^1" /> や <InlineMath math="L^\infty" /> で有界ではありません。<InlineMath math="L^1" /> の代わりに、特異積分作用素と相性のよい空間がハーディ空間 <InlineMath math="H^1" /> で、<InlineMath math="L^\infty" /> の代わりになる空間が、平均振動が有界な関数の空間 BMO です。この 2 つは、フェフェルマンの双対性 <InlineMath math="(H^1)^* = \mathrm{BMO}" /> で結ばれています。この節では、BMO の定義とジョン＝ニーレンバーグの不等式、<InlineMath math="H^1" /> の原子による定義、そして双対性を証明します。</p>

            <p className="leading-relaxed">以下、「立方体」は、座標軸に平行な辺をもつ立方体とし、<InlineMath math="\displaystyle f_Q = \dfrac{1}{|Q|}\displaystyle \int_Qf" /> は、<InlineMath math="Q" /> 上の平均を表します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">BMO 空間</h2>

            <ContentBox type="definition" title="Definition 4.5-1 (BMO)">
                <p><InlineMath math="f \in L^1_{\mathrm{loc}}(\mathbb{R}^n)" /> が<b>有界平均振動</b>をもつ（<InlineMath math="f \in \mathrm{BMO}" />）とは、次の量が有限であることをいう。</p>
                <BlockMath math="\|f\|_* = \sup_Q\frac{1}{|Q|}\int_Q|f(x) - f_Q|\, dx" />
                <p>ここで <InlineMath math="Q" /> は、すべての立方体を動く。<InlineMath math="\|f\|_*" /> は、定数関数に対して 0 になるので、BMO は、定数を無視して扱う。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 4.5-1 (有界関数と <InlineMath math="\log|x|" />)</span>}>
                <p><InlineMath math="f \in L^\infty" /> ならば、<InlineMath math="\displaystyle \dfrac{1}{|Q|}\displaystyle \int_Q|f - f_Q| \le 2\|f\|_\infty" /> なので、<InlineMath math="L^\infty \subset \mathrm{BMO}" /> である。有界でない例が、<InlineMath math="f(x) = \log|x|" />（<InlineMath math="n = 1" />）である。<InlineMath math="Q = [-1, 1]" /> では <InlineMath math="f_Q = -1" /> で、平均振動は <InlineMath math="\displaystyle \int_0^1|\log x + 1|\, dx = \dfrac{1}{e} + \dfrac{1}{e} = \dfrac{2}{e} \approx 0.736" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">有界でない関数の中にも、BMO に入るものがあります。代表例が <InlineMath math="\log|x|" /> です。次の命題で、これを確かめます。</p>

            <ContentBox type="proposition" title={<span>Proposition 4.5-1 (<InlineMath math="\log|x|" /> は BMO に属する)</span>}>
                <p><InlineMath math="n = 1" /> で、<InlineMath math="\|\log|x|\,\|_* \le 8\log 2" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="I" /> を長さ <InlineMath math="\ell" /> の区間とし、<InlineMath math="f = \log|x|" /> とする。<b><InlineMath math="\operatorname{dist}(0, I) \ge \ell" /> の場合</b>：<InlineMath math="I" /> 上で <InlineMath math="f" /> の導関数は <InlineMath math="|1/x| \le 1/\ell" /> で、<InlineMath math="|f(x) - f(x')| \le \ell\cdot\dfrac{1}{\ell} = 1" /> なので、平均振動は 1 以下である。<b><InlineMath math="\operatorname{dist}(0, I) < \ell" /> の場合</b>：<InlineMath math="I \subset [-2\ell, 2\ell]" /> である。平均振動は、任意の定数 <InlineMath math="c" /> に対して、<InlineMath math="\displaystyle \dfrac{1}{\ell}\displaystyle \int_I|f - f_I| \le \dfrac{2}{\ell}\int_I|f - c|" /> で評価できる。<InlineMath math="c = \log\ell" /> ととると、次を得る。</p>
                <BlockMath math="\frac{2}{\ell}\int_{-2\ell}^{2\ell}\Bigl|\log\frac{|x|}{\ell}\Bigr|\, dx = 4\int_0^2|\log t|\, dt = 8\log 2" />
                <p>ここで、<InlineMath math="\displaystyle \int_0^1(-\log t)\, dt = 1" />、<InlineMath math="\displaystyle \int_1^2\log t\, dt = 2\log 2 - 1" /> を使った。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 4.5-1" caption={<><InlineMath math="f(x) = \log|x|" /> のグラフと、<InlineMath math="Q = [-1, 1]" /> での平均 <InlineMath math="f_Q = -1" />。<InlineMath math="f" /> は原点で <InlineMath math="-\infty" /> に発散するが、平均振動は <InlineMath math="2/e" /> にとどまる。</>}>
                <FigH45 />
            </Figure>

            <p className="leading-relaxed">BMO の関数は、有界でなくても、指数関数的に小さい確率でしか、平均から離れません。</p>

            <ContentBox type="theorem" title="Theorem 4.5-1 (ジョン＝ニーレンバーグの不等式)">
                <p><InlineMath math="f \in \mathrm{BMO}(\mathbb{R}^n)" />、<InlineMath math="Q" /> を立方体、<InlineMath math="\lambda > 0" /> とする。次が成り立つ。ここで <InlineMath math="L = 2(1 + 2^n)\|f\|_*" /> である。</p>
                <BlockMath math="\bigl|\{x \in Q : |f(x) - f_Q| > \lambda\}\bigr| \le 2\,e^{-\lambda\log 2/L}\,|Q|" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\|f\|_* = 1" /> と正規化する。<InlineMath math="\displaystyle E(\lambda) = \displaystyle \sup_Q\dfrac{|\{x \in Q : |f - f_Q| > \lambda\}|}{|Q|}" /> とおく。立方体 <InlineMath math="Q" /> に、Theorem 4.1-3 のカルデロン＝ジグムント分解を、関数 <InlineMath math="(f - f_Q)\mathbf{1}_Q" /> と高さ <InlineMath math="\alpha = 2" /> で適用する（平均 <InlineMath math="\displaystyle \dfrac{1}{|Q|}\displaystyle \int_Q|f - f_Q| \le 1 < 2" /> なので、極大立方体 <InlineMath math="Q_j" /> は <InlineMath math="Q" /> の真の部分立方体である）。このとき、<InlineMath math="\displaystyle \sum_j|Q_j| \le \dfrac{1}{2}|Q|" />、<InlineMath math="Q" /> の <InlineMath math="\bigcup Q_j" /> の外で <InlineMath math="|f - f_Q| \le 2" /> で、<InlineMath math="|f_{Q_j} - f_Q| \le 2^n\cdot 2" /> である。</p>
                <p className="mt-2"><InlineMath math="x \in Q_j" /> で <InlineMath math="|f(x) - f_Q| > \lambda + 2 + 2^{n+1}" /> なら、<InlineMath math="|f(x) - f_{Q_j}| > \lambda + 2" /> なので、<InlineMath math="\lambda' = \lambda + 2(1 + 2^n)" /> に対して、次が成り立つ。</p>
                <BlockMath math="E(\lambda') \le \sum_j\frac{|Q_j|}{|Q|}E(\lambda) \le \frac{1}{2}E(\lambda)" />
                <p className="mt-2"><InlineMath math="E(0) \le 1" /> から、帰納的に <InlineMath math="E(kL) \le 2^{-k}" />（<InlineMath math="L = 2(1 + 2^n)" />）である。<InlineMath math="E" /> が非増加なので、一般の <InlineMath math="\lambda" /> では <InlineMath math="E(\lambda) \le 2^{-\lfloor\lambda/L\rfloor} \le 2\cdot 2^{-\lambda/L}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 4.5-1 の指数的な減衰を、<InlineMath math="f = \log|x|" /> の分布関数で確かめます。</p>

            <ContentBox type="example" title={<span>Example 4.5-2 (<InlineMath math="\log|x|" /> での減衰)</span>}>
                <p><InlineMath math="f = \log|x|" />、<InlineMath math="Q = [-1, 1]" />、<InlineMath math="f_Q = -1" /> では、<InlineMath math="\lambda \ge 1" /> のとき、<InlineMath math="\{x \in Q : |f - f_Q| > \lambda\} = \{|x| < e^{-1-\lambda}\}" /> で、相対的な測度は <InlineMath math="e^{-1-\lambda}" /> である。<InlineMath math="\lambda = 2" /> では <InlineMath math="e^{-3} \approx 0.0498" /> で、指数的に減衰する。</p>
            </ContentBox>

            <p className="leading-relaxed">ジョン＝ニーレンバーグの不等式から、BMO の定義の <InlineMath math="L^1" /> 平均を、任意の <InlineMath math="p" /> に取り替えても、同値なノルムが得られます。これが次の系です。</p>

            <ContentBox type="corollary" title={<span>Corollary 4.5-1 (<InlineMath math="L^p" /> 平均振動)</span>}>
                <p><InlineMath math="f \in \mathrm{BMO}" /> ならば、すべての <InlineMath math="1 \le p < \infty" /> と立方体 <InlineMath math="Q" /> に対し、<InlineMath math="\displaystyle \left(\dfrac{1}{|Q|}\displaystyle \int_Q|f - f_Q|^p\right)^{1/p} \le C_{n, p}\|f\|_*" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \dfrac{1}{|Q|}\displaystyle \int_Q|f - f_Q|^p = \dfrac{p}{|Q|}\int_0^\infty\lambda^{p-1}\bigl|\{|f - f_Q| > \lambda\}\bigr|\, d\lambda \le 2p\int_0^\infty\lambda^{p-1}e^{-\lambda\log 2/L}\, d\lambda" /> で、右辺は <InlineMath math="2p\,\Gamma(p)\,(L/\log 2)^p" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ハーディ空間 <InlineMath math="H^1" /> と双対性</h2>

            <p className="leading-relaxed">次に、<InlineMath math="L^1" /> の部分空間として、<InlineMath math="H^1" /> を原子で定義します。</p>

            <ContentBox type="definition" title={<span>Definition 4.5-2 (原子と <InlineMath math="H^1" />)</span>}>
                <p>関数 <InlineMath math="a" /> が、立方体 <InlineMath math="Q" /> に付随する <InlineMath math="(1, 2)" /> <b>原子</b>（atom）であるとは、次を満たすことをいう。</p>
                <BlockMath math="\operatorname{supp}a \subset Q, \qquad \|a\|_2 \le |Q|^{-1/2}, \qquad \int a = 0" />
                <p><b>ハーディ空間</b> <InlineMath math="H^1(\mathbb{R}^n)" /> を、原子 <InlineMath math="a_j" /> と <InlineMath math="\displaystyle \sum_j|\lambda_j| < \infty" /> により <InlineMath math="\displaystyle f = \sum_j\lambda_ja_j" /> と書ける関数の全体とし、<InlineMath math="\displaystyle \|f\|_{H^1} = \inf\sum_j|\lambda_j|" />（下限は、すべての表示について）とおく。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-3 (原子の例)">
                <p><InlineMath math="n = 1" />、<InlineMath math="Q = [0, 1]" />、<InlineMath math="a = \mathbf{1}_{[0, 1/2]} - \mathbf{1}_{[1/2, 1]}" /> は、原子である。<InlineMath math="\|a\|_2 = 1 = |Q|^{-1/2}" />、<InlineMath math="\displaystyle \int a = 0" /> で、<InlineMath math="\|a\|_1 = 1" /> である。一般に、原子 <InlineMath math="a" /> は、<InlineMath math="\|a\|_1 \le |Q|^{1/2}\|a\|_2 \le 1" /> を満たすので、<InlineMath math="H^1 \subset L^1" /> で、<InlineMath math="\|f\|_1 \le \|f\|_{H^1}" /> である。また <InlineMath math="\displaystyle \int f = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">原子で作られる空間 <InlineMath math="H^1" /> と BMO は、互いの双対空間になっています。次の定理が、その双対性を述べます。</p>

            <ContentBox type="theorem" title="Theorem 4.5-2 (フェフェルマンの双対性)">
                <p><InlineMath math="b \in \mathrm{BMO}" /> に対し、<InlineMath math="\ell_b(f) = \displaystyle \int fb\, dx" /> は、<InlineMath math="H^1" /> 上の有界な線形汎関数に拡張され、<InlineMath math="|\ell_b(f)| \le C\|b\|_*\|f\|_{H^1}" /> である。逆に、<InlineMath math="H^1" /> 上の任意の有界な線形汎関数 <InlineMath math="\ell" /> は、<InlineMath math="\ell = \ell_b" />（<InlineMath math="b \in \mathrm{BMO}" />、<InlineMath math="\|b\|_* \le \|\ell\|" />）の形に書ける。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>前半</b>：原子 <InlineMath math="a" />（立方体 <InlineMath math="Q" />）に対し、<InlineMath math="\displaystyle \int a = 0" /> から、コーシー＝シュワルツの不等式と Corollary 4.5-1（<InlineMath math="p = 2" />）により、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \Bigl|\int ab\Bigr| &= \Bigl|\int_Qa\,(b - b_Q)\Bigr| \\ &\le \|a\|_2\Bigl(\int_Q|b - b_Q|^2\Bigr)^{1/2} \le C\|b\|_* \end{aligned}" />
                <p className="mt-2"><InlineMath math="f = \sum\lambda_ja_j" /> では、<InlineMath math="|\ell_b(f)| \le C\|b\|_*\sum|\lambda_j|" /> である。</p>
                <p className="mt-2"><b>後半</b>：<InlineMath math="\ell \in (H^1)^*" /> とする。立方体 <InlineMath math="Q" /> に台をもち、平均 0 の <InlineMath math="g \in L^2" /> は、<InlineMath math="g/(|Q|^{1/2}\|g\|_2)" /> が原子なので、<InlineMath math="\|g\|_{H^1} \le |Q|^{1/2}\|g\|_2" /> で、<InlineMath math="\ell" /> は、この空間 <InlineMath math="L^2_0(Q)" /> 上で、ノルム <InlineMath math="\|\ell\||Q|^{1/2}" /> 以下の有界な線形汎関数である。リースの表現定理により、平均 0 の <InlineMath math="\beta_Q \in L^2(Q)" /> で、<InlineMath math="\ell(g) = \displaystyle \int g\beta_Q" />、<InlineMath math="\|\beta_Q\|_2 \le \|\ell\||Q|^{1/2}" /> となるものがある。<InlineMath math="Q_k = [-k, k]^n" /> とすると、<InlineMath math="\beta_{Q_{k+1}}|_{Q_k}" /> と <InlineMath math="\beta_{Q_k}" /> は、定数だけ違うので、定数を調整して、<InlineMath math="\mathbb{R}^n" /> 上の関数 <InlineMath math="b" /> で、各 <InlineMath math="Q_k" /> 上で <InlineMath math="\beta_{Q_k}" /> と定数だけ異なるものが定まる。任意の立方体 <InlineMath math="Q \subset Q_k" /> では、<InlineMath math="b - b_Q" /> は <InlineMath math="\beta_Q" /> と一致する（<InlineMath math="\beta_Q" /> の一意性による）ので、<InlineMath math="\displaystyle \dfrac{1}{|Q|}\displaystyle \int_Q|b - b_Q| \le |Q|^{-1/2}\|\beta_Q\|_2 \le \|\ell\|" /> である。したがって <InlineMath math="b \in \mathrm{BMO}" />、<InlineMath math="\|b\|_* \le \|\ell\|" /> で、<InlineMath math="\ell(a) = \displaystyle \int ab" /> はすべての原子で成り立つので、<InlineMath math="\ell = \ell_b" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 4.5-2 の評価を、Example 4.5-3 の原子 <InlineMath math="a" /> と <InlineMath math="b = \log|x|" /> の積分で確かめます。</p>

            <ContentBox type="example" title={<span>Example 4.5-4 (原子と <InlineMath math="\log|x|" /> の対)</span>}>
                <p>Example 4.5-3 の原子 <InlineMath math="a" /> と <InlineMath math="b = \log|x|" /> に対し、<InlineMath math="\displaystyle \int ab = \int_0^{1/2}\log x\, dx - \int_{1/2}^1\log x\, dx = \Bigl(-\frac{\log 2}{2} - \frac{1}{2}\Bigr) - \Bigl(-\frac{1}{2} + \frac{\log 2}{2}\Bigr) = -\log 2 \approx -0.693" /> である。これは、Proposition 4.5-1 の評価 <InlineMath math="\|b\|_* \le 8\log 2" /> と、原子のノルム 1 から出る上限 <InlineMath math="C\|b\|_*" /> の範囲に収まる。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、リース変換と <InlineMath math="H^1" />、BMO の関係を述べます。</p>

            <ContentBox type="remark" title={<span>リース変換と <InlineMath math="H^1" />、BMO</span>}>
                <p>特異積分作用素は、<InlineMath math="L^\infty" /> ではなく BMO へ、<InlineMath math="L^1" /> ではなく <InlineMath math="H^1" /> から <InlineMath math="L^1" /> へ、有界に作用します。<InlineMath math="H^1" /> は、リース変換 <InlineMath math="R_j" /> に関して閉じており、<InlineMath math="f \in L^1" /> について、<InlineMath math="f \in H^1 \Leftrightarrow R_jf \in L^1" />（すべての <InlineMath math="j" />）が成り立ちます（スタインとワイスの結果）。<InlineMath math="H^1" /> と BMO の補間によって、<InlineMath math="L^p" /> の有界性が、鋭い形で得られます（フェフェルマン＝スタインの補間）。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、<InlineMath math="L^1" /> と <InlineMath math="L^\infty" /> に代わる、<InlineMath math="H^1" /> と BMO を導入し、双対性を示しました。</p>

            <ContentBox type="note" title="§4.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>BMO は、立方体上の平均振動が有界な関数の空間で、<InlineMath math="L^\infty" /> より広く、<InlineMath math="\log|x|" /> を含む（Definition 4.5-1、Proposition 4.5-1）。</li>
                    <li>ジョン＝ニーレンバーグの不等式により、BMO 関数は指数的に集中する（Theorem 4.5-1）。</li>
                    <li><InlineMath math="H^1" /> は、<InlineMath math="(1, 2)" /> 原子の和で表される関数の空間で、<InlineMath math="(H^1)^* = \mathrm{BMO}" /> である（Definition 4.5-2、Theorem 4.5-2）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
