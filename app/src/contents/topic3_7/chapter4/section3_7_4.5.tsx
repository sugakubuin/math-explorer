import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_5_1 } from '../figures/Figures';

export default function GammaBetaDistributions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">待ち時間の和や、割合の不確かさを表すときに繰り返し現れるのが、ガンマ分布とベータ分布です。本節では2つの分布を定義し、独立な確率変数の演算を通じて互いに結び付いていることを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガンマ分布とベータ分布の定義</h2>
            <p className="leading-relaxed">規格化定数には、ガンマ関数 <InlineMath math="\displaystyle \Gamma(a) = \int_0^{\infty} t^{a-1} e^{-t} dt" /> と、ベータ関数 <InlineMath math="\displaystyle B(a, b) = \int_0^1 t^{a-1} (1-t)^{b-1} dt" /> を使います（<InlineMath math="a, b > 0" />）。</p>

            <ContentBox type="definition" title="Definition 4.5-1 (ガンマ分布)">
                <p><InlineMath math="a > 0" />、<InlineMath math="\lambda > 0" /> とする。次の密度をもつ分布を、形状母数 <InlineMath math="a" />、率母数 <InlineMath math="\lambda" /> の<b>ガンマ分布（gamma distribution）</b>といい、<InlineMath math="\mathrm{Ga}(a, \lambda)" /> と書く。</p>
                <BlockMath math="f(x) = \frac{\lambda^a}{\Gamma(a)} x^{a-1} e^{-\lambda x} \qquad (x > 0)" />
                <p><InlineMath math="x \leq 0" /> では <InlineMath math="f(x) = 0" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-1 (指数分布とカイ2乗分布)">
                <p><InlineMath math="\mathrm{Ga}(1, \lambda)" /> は指数分布である。<InlineMath math="n" /> を正の整数として、<InlineMath math="\mathrm{Ga}(n/2, 1/2)" /> を自由度 <InlineMath math="n" /> の<b>カイ2乗分布（chi-squared distribution）</b>という。</p>
            </ContentBox>
            <p className="leading-relaxed">次の分布は、値が <InlineMath math="0" /> と <InlineMath math="1" /> の間に限られる量のモデルです。</p>

            <ContentBox type="definition" title="Definition 4.5-2 (ベータ分布)">
                <p><InlineMath math="a, b > 0" /> とする。次の密度をもつ分布を<b>ベータ分布（beta distribution）</b>といい、<InlineMath math="\mathrm{Be}(a, b)" /> と書く。</p>
                <BlockMath math="g(x) = \frac{x^{a-1} (1-x)^{b-1}}{B(a, b)} \qquad (0 < x < 1)" />
                <p>区間の外では <InlineMath math="g(x) = 0" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-2 (形の違い)">
                <p><InlineMath math="\mathrm{Be}(1, 1)" /> は区間 <InlineMath math="(0, 1)" /> の一様分布である。<InlineMath math="\mathrm{Be}(2, 2)" /> の密度は <InlineMath math="6x(1-x)" /> で中央が高い。<InlineMath math="\mathrm{Be}(1/2, 1/2)" /> は両端の密度が高い。</p>
            </ContentBox>

            <Figure label="Figure 4.5-1" caption={<>ベータ分布の密度。<InlineMath math="\mathrm{Be}(1,1)" />（一様）、<InlineMath math="\mathrm{Be}(2,2)" />（<InlineMath math="6x(1-x)" />、中央が高い）、<InlineMath math="\mathrm{Be}(1/2,1/2)" />（両端が高い）。</>}>
                <Fig4_5_1 />
            </Figure>
            <p className="leading-relaxed">モーメントは、定義の積分がそのまま使えます。</p>

            <ContentBox type="proposition" title="Proposition 4.5-1 (平均と分散)">
                <p><InlineMath math="X \sim \mathrm{Ga}(a, \lambda)" /> ならば <InlineMath math="E[X] = a/\lambda" />、<InlineMath math="V(X) = a/\lambda^2" /> である。<InlineMath math="Y \sim \mathrm{Be}(a, b)" /> ならば次が成り立つ。</p>
                <BlockMath math="\begin{aligned} E[Y] &= \frac{a}{a+b}, \\ V(Y) &= \frac{ab}{(a+b)^2 (a+b+1)} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>置換 <InlineMath math="t = \lambda x" /> より <InlineMath math="E[X^k] = \Gamma(a+k) / (\Gamma(a) \lambda^k)" /> である。<InlineMath math="\Gamma(a+1) = a \Gamma(a)" /> より <InlineMath math="E[X] = a/\lambda" />、<InlineMath math="E[X^2] = a(a+1)/\lambda^2" /> となる。ベータ分布では <InlineMath math="E[Y^k] = B(a+k, b)/B(a, b)" /> である。<InlineMath math="B(a, b) = \Gamma(a)\Gamma(b)/\Gamma(a+b)" /> より、<InlineMath math="E[Y] = a/(a+b)" />、<InlineMath math="E[Y^2] = a(a+1)/((a+b)(a+b+1))" /> を得る。分散は <InlineMath math="E[Y^2] - E[Y]^2" /> を計算する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">2つの分布は、次の定理で結び付きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分布の間の関係</h2>
            <p className="leading-relaxed">独立なガンマ変数の「合計」と「内訳の割合」を調べます。</p>

            <ContentBox type="theorem" title="Theorem 4.5-1 (和と割合の独立性)">
                <p><InlineMath math="X \sim \mathrm{Ga}(a, \lambda)" /> と <InlineMath math="Y \sim \mathrm{Ga}(b, \lambda)" /> が独立ならば、<InlineMath math="U = X + Y" /> と <InlineMath math="V = X/(X+Y)" /> は独立で、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} U &\sim \mathrm{Ga}(a+b, \lambda), \\ V &\sim \mathrm{Be}(a, b) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>変換 <InlineMath math="x = uv" />、<InlineMath math="y = u(1-v)" /> は、<InlineMath math="u > 0" />、<InlineMath math="0 < v < 1" /> から第1象限への全単射で、ヤコビ行列式の絶対値は <InlineMath math="u" /> である。独立性より <InlineMath math="(X, Y)" /> の密度は積であり、<InlineMath math="(U, V)" /> の密度は次のようになる。</p>
                <BlockMath math="\frac{\lambda^{a+b}}{\Gamma(a)\Gamma(b)}\, u^{a+b-1} e^{-\lambda u}\, v^{a-1} (1-v)^{b-1}" />
                <p><InlineMath math="u" /> の関数と <InlineMath math="v" /> の関数の積に分かれたので、<InlineMath math="U" /> と <InlineMath math="V" /> は独立である。それぞれを規格化すると、<InlineMath math="\mathrm{Ga}(a+b, \lambda)" /> と <InlineMath math="\mathrm{Be}(a, b)" /> の密度になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">規格化定数を比べると、<InlineMath math="B(a,b) = \Gamma(a)\Gamma(b)/\Gamma(a+b)" /> という公式も同時に得られます。定理を繰り返し使うと、独立な指数分布の <InlineMath math="n" /> 個の和は <InlineMath math="\mathrm{Ga}(n, \lambda)" /> になります。</p>

            <ContentBox type="example" title="Example 4.5-3 (標準正規分布の2乗和)">
                <p><InlineMath math="Z" /> が標準正規分布に従うとき、<InlineMath math="Z^2" /> の密度は <InlineMath math="x^{-1/2} e^{-x/2} / \sqrt{2\pi}" />（<InlineMath math="x > 0" />）で、<InlineMath math="\mathrm{Ga}(1/2, 1/2)" /> である。定理より、独立な <InlineMath math="n" /> 個の <InlineMath math="Z_i^2" /> の和は自由度 <InlineMath math="n" /> のカイ2乗分布に従う。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">順序統計量への応用</h2>
            <p className="leading-relaxed">一様乱数を小さい順に並べると、ベータ分布が現れます。独立な確率変数 <InlineMath math="X_1, \ldots, X_n" /> を小さい順に並べた第 <InlineMath math="k" /> 番目 <InlineMath math="X_{(k)}" /> を、第 <InlineMath math="k" /> <b>順序統計量（order statistic）</b>といいます。</p>

            <ContentBox type="theorem" title="Theorem 4.5-2 (一様分布の順序統計量)">
                <p><InlineMath math="X_1, \ldots, X_n" /> が独立で <InlineMath math="(0, 1)" /> の一様分布に従うとき、次が成り立つ。</p>
                <BlockMath math="X_{(k)} \sim \mathrm{Be}(k, n - k + 1)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X_{(k)} \leq x" /> は、<InlineMath math="x" /> 以下の <InlineMath math="X_i" /> が <InlineMath math="k" /> 個以上あることと同値である。その個数は二項分布に従うので、分布関数は次のようになる。</p>
                <BlockMath math="F(x) = \sum_{j=k}^{n} \binom{n}{j} x^j (1-x)^{n-j}" />
                <p>微分し、<InlineMath math="j \binom{n}{j} = n \binom{n-1}{j-1}" />、<InlineMath math="(n-j) \binom{n}{j} = n \binom{n-1}{j}" /> を使うと、隣り合う項が打ち消し合う。残るのは次の項である。</p>
                <BlockMath math="F'(x) = n \binom{n-1}{k-1} x^{k-1} (1-x)^{n-k}" />
                <p>これは <InlineMath math="\mathrm{Be}(k, n-k+1)" /> の密度である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理から、<InlineMath math="X_{(k)}" /> の期待値は <InlineMath math="k/(n+1)" /> です。<InlineMath math="n" /> 個の点は、区間を平均的には <InlineMath math="n+1" /> 等分します。</p>

            <ContentBox type="example" title="Example 4.5-4 (最大値と中央値)">
                <p>最大値 <InlineMath math="X_{(n)}" /> の密度は <InlineMath math="n x^{n-1}" /> で、期待値は <InlineMath math="n/(n+1)" /> である。<InlineMath math="n = 3" /> の中央値 <InlineMath math="X_{(2)}" /> は <InlineMath math="\mathrm{Be}(2, 2)" /> に従う。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="ベイズ統計の共役事前分布">
                <p>表の出る確率 <InlineMath math="p" /> の事前分布を <InlineMath math="\mathrm{Be}(a, b)" /> とし、<InlineMath math="n" /> 回中 <InlineMath math="k" /> 回表が出たとします。ベイズの定理で計算すると、事後分布は <InlineMath math="\mathrm{Be}(a+k, b+n-k)" /> になります。分布の型が変わらないので、ベータ分布は二項分布の共役事前分布と呼ばれます（数理統計学）。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§4.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ガンマ分布は指数分布とカイ2乗分布を含む。</li>
                    <li>ベータ分布は <InlineMath math="(0,1)" /> 上の分布で、一様分布を含む。</li>
                    <li>独立なガンマ変数の和はガンマ分布、割合はベータ分布に従い、両者は独立である。</li>
                    <li>一様分布の第 <InlineMath math="k" /> 順序統計量は <InlineMath math="\mathrm{Be}(k, n-k+1)" /> に従う。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
