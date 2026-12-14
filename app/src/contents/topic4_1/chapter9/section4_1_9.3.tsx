import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig9_3_2 } from '../figures/Figures';

export default function CompactSelfAdjointSpectrum() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">対称行列は直交行列で対角化できました。コンパクトな自己共役作用素についても、まったく同じ形の定理が成り立ちます。固有ベクトルからなる正規直交系で、作用素が完全に表せるのです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">固有値の存在</h2>
            <p className="leading-relaxed">無限次元の有界自己共役作用素は、固有値をもたないことがあります。コンパクト性がその存在を保証します。</p>

            <ContentBox type="example" title="Example 9.3-1 (固有値をもたない自己共役作用素)">
                <p><InlineMath math="L^2(0,1)" /> の掛け算作用素 <InlineMath math="(Af)(t) = tf(t)" /> は自己共役だが、<InlineMath math="(t - \lambda)f = 0" /> は <InlineMath math="f = 0" /> を導くので固有値をもたない。<InlineMath math="A" /> はコンパクトでない。</p>
            </ContentBox>
            <p className="leading-relaxed">最大の固有値は、2次形式の最大化で見つかります。</p>

            <ContentBox type="theorem" title="Theorem 9.3-1 (固有値の存在)">
                <p><InlineMath math="A \ne 0" /> をヒルベルト空間 <InlineMath math="H" /> 上のコンパクトな自己共役作用素とする。<InlineMath math="\|A\|" /> か <InlineMath math="-\|A\|" /> の少なくとも一方は <InlineMath math="A" /> の固有値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 8.2-2 より、単位ベクトル <InlineMath math="x_n" /> で <InlineMath math="|\langle Ax_n,x_n\rangle| \to \|A\|" /> となるものがある。部分列をとり <InlineMath math="\langle Ax_n,x_n\rangle \to \lambda" />（<InlineMath math="|\lambda| = \|A\|" />）、さらに <InlineMath math="Ax_n \to y" /> とする。</p>
                <BlockMath math="\begin{aligned} \|Ax_n - \lambda x_n\|^2 &= \|Ax_n\|^2 + \lambda^2 \\ &\quad - 2\lambda\langle Ax_n, x_n\rangle \\ &\le 2\lambda^2 - 2\lambda\langle Ax_n,x_n\rangle \end{aligned}" />
                <p>右辺は <InlineMath math="0" /> に収束するので <InlineMath math="\lambda x_n - Ax_n \to 0" /> である。よって <InlineMath math="x_n \to y/\lambda" /> となり、<InlineMath math="x = y/\lambda" /> は単位ベクトルで <InlineMath math="Ax = \lambda x" /> を満たす。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">固有値がまったく見つからないのは <InlineMath math="A = 0" /> の場合だけです。次に、固有空間の大きさと固有値の分布を調べます。</p>

            <ContentBox type="proposition" title="Proposition 9.3-1 (固有値の分布)">
                <p><InlineMath math="A" /> をコンパクトな自己共役作用素とする。任意の <InlineMath math="\varepsilon > 0" /> に対し、<InlineMath math="|\lambda| \ge \varepsilon" /> を満たす固有値に属する固有ベクトルの正規直交系は有限である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>無限個の正規直交な固有ベクトル <InlineMath math="e_n" />（<InlineMath math="Ae_n = \lambda_ne_n" />、<InlineMath math="|\lambda_n| \ge \varepsilon" />）があるとする。このとき <InlineMath math="\|Ae_n\| = |\lambda_n| \ge \varepsilon" /> だが、<InlineMath math="e_n \rightharpoonup 0" /> なので <InlineMath math="\|Ae_n\| \to 0" /> である（Example 9.1-4）。矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">したがって、<InlineMath math="0" /> でない固有値の固有空間は有限次元で、固有値は <InlineMath math="0" /> 以外に集積しません。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">スペクトル定理</h2>
            <p className="leading-relaxed">これらを組み合わせて、対角化定理を得ます。</p>

            <ContentBox type="theorem" title="Theorem 9.3-2 (ヒルベルト＝シュミットの展開定理)">
                <p><InlineMath math="A" /> をヒルベルト空間 <InlineMath math="H" /> のコンパクトな自己共役作用素とする。実数の固有値 <InlineMath math="\lambda_n \ne 0" /> と固有ベクトルの正規直交系 <InlineMath math="(e_n)" /> があって、すべての <InlineMath math="x" /> で</p>
                <BlockMath math="Ax = \sum_n \lambda_n \langle x, e_n\rangle e_n" />
                <p>が成り立つ。系が無限ならば</p>
                <BlockMath math="\lambda_n \to 0" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="0" /> でない各固有値の固有空間から正規直交基底をとって並べ、<InlineMath math="(e_n)" /> とする。Proposition 9.3-1 より、この系は可算で、無限なら <InlineMath math="\lambda_n \to 0" /> である。<InlineMath math="E" /> を <InlineMath math="(e_n)" /> の張る閉部分空間とする。<InlineMath math="AE \subset E" /> なので、自己共役性より <InlineMath math="AE^\perp \subset E^\perp" /> である。<InlineMath math="A" /> の <InlineMath math="E^\perp" /> への制限はコンパクトな自己共役作用素である。これが <InlineMath math="0" /> でなければ Theorem 9.3-1 より固有値 <InlineMath math="\ne 0" /> の固有ベクトルが <InlineMath math="E^\perp" /> にあり、<InlineMath math="E" /> の定義に反する。よって <InlineMath math="E^\perp \subset \mathrm{Ker}\,A" /> である。<InlineMath math="x = P_Ex + (x - P_Ex)" /> に <InlineMath math="A" /> を作用させ、Theorem 7.3-2 を使えば展開式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="E^\perp" /> は <InlineMath math="\mathrm{Ker}\,A" /> なので、<InlineMath math="\mathrm{Ker}\,A" /> の正規直交基底を加えれば、<InlineMath math="H" /> は固有ベクトルからなる完全正規直交系をもちます。</p>

            <ContentBox type="example" title="Example 9.3-2 (積分作用素の固有展開)">
                <p><InlineMath math="L^2(0,1)" /> で核 <InlineMath math="k(s,t) = \min(s,t)" /> の積分作用素 <InlineMath math="G" /> は、コンパクトな自己共役作用素である。<InlineMath math="Gf = u" /> は <InlineMath math="-u'' = f" />、<InlineMath math="u(0) = 0" />、<InlineMath math="u'(1) = 0" /> と同値である。固有値問題は <InlineMath math="-u'' = u/\lambda" /> となり</p>
                <BlockMath math="\begin{aligned} e_n(t) &= \sqrt{2}\sin\bigl((n - \tfrac12)\pi t\bigr), \\ \lambda_n &= \frac{1}{(n - \tfrac12)^2\pi^2} \end{aligned}" />
                <p>を得る。<InlineMath math="\mathrm{Ker}\,G = \{0\}" /> なので、<InlineMath math="(e_n)" /> は <InlineMath math="L^2(0,1)" /> の完全正規直交系である。</p>
            </ContentBox>

            <Figure label="Figure 9.3-1" caption={<>核 <InlineMath math="\min(s,t)" /> の固有値と固有関数。</>}>
                <Fig9_3_2 />
            </Figure>
            <p className="leading-relaxed">この例を使うと、第3章で予告したヴォルテラ作用素のノルムが計算できます。</p>

            <ContentBox type="example" title="Example 9.3-3 (ヴォルテラ作用素のノルム)">
                <p><InlineMath math="\displaystyle Vf(t) = \int_0^t f" /> に対し、<InlineMath math="\displaystyle VV^\ast g(s) = \int_0^s\int_t^1 g(r)\,dr\,dt" /> は、積分順序を交換すると核 <InlineMath math="\min(s,r)" /> の積分作用素 <InlineMath math="G" /> に等しい。よって</p>
                <BlockMath math="\|V\|^2 = \|VV^\ast\| = \lambda_1 = \frac{4}{\pi^2}" />
                <p>であり、<InlineMath math="\|V\| = 2/\pi" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">固有値は、最大最小の原理でも特徴づけられます。</p>

            <ContentBox type="theorem" title="Theorem 9.3-3 (ミニマックス原理)">
                <p><InlineMath math="A \ge 0" /> をコンパクトな作用素とし、正の固有値を重複度を込めて <InlineMath math="\mu_1 \ge \mu_2 \ge \cdots" /> と並べる。<InlineMath math="n" /> 番目の固有値があるとき、次が成り立つ。</p>
                <BlockMath math="\mu_n = \min_{\dim M = n-1}\ \max_{x \perp M,\,\|x\|=1} \langle Ax, x\rangle" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>固有ベクトルを <InlineMath math="e_k" /> とし、<InlineMath math="\mathrm{Ker}\,A" /> の部分を含めて展開すると <InlineMath math="\displaystyle \langle Ax,x\rangle = \sum_k \mu_k|\langle x,e_k\rangle|^2" /> である。<InlineMath math="M = \mathrm{span}(e_1,\ldots,e_{n-1})" /> ならば、<InlineMath math="x \perp M" /> で右辺は <InlineMath math="\mu_n" /> 以下で、<InlineMath math="x = e_n" /> で等号になる。一般の <InlineMath math="(n-1)" /> 次元の <InlineMath math="M" /> に対しては、<InlineMath math="\mathrm{span}(e_1,\ldots,e_n)" /> の中に <InlineMath math="M" /> と直交する単位ベクトル <InlineMath math="x" /> があり、<InlineMath math="\langle Ax,x\rangle \ge \mu_n" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この特徴づけの利点は、固有ベクトルを知らなくても固有値を比較できることです。</p>

            <ContentBox type="example" title="Example 9.3-4 (固有値の単調性)">
                <p><InlineMath math="0 \le A \le B" /> がともにコンパクトならば、ミニマックス原理より <InlineMath math="\mu_n(A) \le \mu_n(B)" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="主成分分析">
                <p>データの共分散行列の固有ベクトルは、分散が最も大きい方向を順に与えます。無限次元版は、確率過程の共分散を核とする積分作用素の固有展開で、<b>カルーネン＝レーヴェ展開（Karhunen-Loève expansion）</b>と呼ばれます。信号の圧縮やパターン認識に使われています。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§9.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="0" /> でないコンパクト自己共役作用素は、<InlineMath math="\pm\|A\|" /> のどちらかを固有値にもつ（Theorem 9.3-1）。</li>
                    <li><InlineMath math="\displaystyle Ax = \sum\lambda_n\langle x,e_n\rangle e_n" /> と固有ベクトルで展開でき、<InlineMath math="\lambda_n \to 0" /> である（Theorem 9.3-2）。</li>
                    <li>正の固有値はミニマックス原理で特徴づけられる（Theorem 9.3-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
