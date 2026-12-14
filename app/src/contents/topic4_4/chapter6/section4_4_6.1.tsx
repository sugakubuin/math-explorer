import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function QAnalogues() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">整数 <InlineMath math="n" /> を <InlineMath math="(1-q^n)/(1-q)" /> に置き換えると、<InlineMath math="q \to 1" /> で元に戻る1つの変形が得られます。この考えで超幾何級数を変形したものが、基本超幾何級数です。本節では <InlineMath math="|q| < 1" /> とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">変形を考える利点は、1つのパラメータを加えることで、公式の構造がよく見えるようになることです。組合せ論では、数え上げに重みを付けることにあたります。極限をとれば、元の公式が得られます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">q 類似</h2>

            <ContentBox type="definition" title="Definition 6.1-1 (q シフト階乗と q 整数)">
                <p>次の積を <b><InlineMath math="q" /> シフト階乗</b>（<InlineMath math="q" /> ポッホハンマー記号）といい、<InlineMath math="(a;q)_0 = 1" /> とする。<InlineMath math="n = \infty" /> の無限積も同じ記号で表す。</p>
                <BlockMath math="(a;q)_n = \prod_{k=0}^{n-1}(1-aq^k)" />
                <p>また <InlineMath math="[n]_q = (1-q^n)/(1-q)" /> を <b><InlineMath math="q" /> 整数</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (階乗の q 類似)">
                <p><InlineMath math="[3]_q = 1+q+q^2" /> は <InlineMath math="q \to 1" /> で <InlineMath math="3" /> になる。また <InlineMath math="(q;q)_n/(1-q)^n = [1]_q[2]_q\cdots[n]_q" /> は <InlineMath math="n!" /> に近づく。</p>
            </ContentBox>
            <p className="leading-relaxed">続いて、この記号を使って級数を定義します。</p>

            <ContentBox type="definition" title="Definition 6.1-2 (基本超幾何級数)">
                <p><InlineMath math="c" /> は <InlineMath math="q^{-m}" />（<InlineMath math="m" /> は非負整数）の形でないとする。次の級数を<b>基本超幾何級数</b>（ハイネの級数、<InlineMath math="q" /> 超幾何級数）という。</p>
                <BlockMath math="\begin{aligned} &{}_2\phi_1(a,b;c;q,z) \\ &= \sum_{n=0}^\infty \frac{(a;q)_n\,(b;q)_n}{(c;q)_n\,(q;q)_n}\,z^n \end{aligned}" />
                <p>同様に <InlineMath math="\displaystyle {}_1\phi_0(a;-;q,z) = \sum(a;q)_nz^n/(q;q)_n" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-2 (等比級数)">
                <p><InlineMath math="b = c" /> とすると <InlineMath math="{}_2\phi_1" /> は <InlineMath math="{}_1\phi_0" /> になる。さらに <InlineMath math="a = q" /> とすれば、等比級数 <InlineMath math="\displaystyle \sum z^n = 1/(1-z)" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">分母に現れる <InlineMath math="q" /> シフト階乗は、通常の階乗の役割を果たします。条件 <InlineMath math="|q| < 1" /> があるので、無限積は収束します。有限の <InlineMath math="n" /> での値は、無限積の比としても表せます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">q 二項定理</h2>
            <p className="leading-relaxed">二項級数 <InlineMath math="(1-z)^{-a}" /> にあたる公式が、基本になります。</p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (q 二項定理)">
                <p><InlineMath math="|z| < 1" /> で次が成り立つ。</p>
                <BlockMath math="\sum_{n=0}^\infty\frac{(a;q)_n}{(q;q)_n}\,z^n = \frac{(az;q)_\infty}{(z;q)_\infty}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>左辺を <InlineMath math="f(z)" /> とする。係数を比べると、<InlineMath math="f(z) - f(qz)" /> と <InlineMath math="f(z) - af(qz)" /> は、ともに <InlineMath math="\displaystyle (1-a)\sum(aq;q)_mz^m/(q;q)_m" /> を使って表せて、次の関係を得る。</p>
                <BlockMath math="f(z) - f(qz) = z\,\bigl(f(z) - a\,f(qz)\bigr)" />
                <p>すなわち <InlineMath math="(1-z)f(z) = (1-az)f(qz)" /> である。これを繰り返すと <InlineMath math="f(z) = f(q^nz)(az;q)_n/(z;q)_n" /> となる。<InlineMath math="n \to \infty" /> で <InlineMath math="f(q^nz) \to f(0) = 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">特別な場合は、指数関数の2つの <InlineMath math="q" /> 類似を与えます。</p>

            <ContentBox type="corollary" title="Corollary 6.1-1 (オイラーの恒等式)">
                <p>次が成り立つ。第1式は <InlineMath math="|z| < 1" />、第2式はすべての <InlineMath math="z" /> で成り立つ。</p>
                <BlockMath math="\begin{aligned} \sum_{n=0}^\infty\frac{z^n}{(q;q)_n} &= \frac{1}{(z;q)_\infty} \\ \sum_{n=0}^\infty\frac{q^{n(n-1)/2}\,z^n}{(q;q)_n} &= (-z;q)_\infty \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>第1式は <InlineMath math="a = 0" /> とする。第2式は <InlineMath math="z" /> を <InlineMath math="-z/a" /> に置き換えて <InlineMath math="a \to \infty" /> とする。<InlineMath math="(a;q)_n(-1/a)^n \to q^{n(n-1)/2}" /> であり、項は一様に評価できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">2つの級数を結ぶ次の変換公式も、この定理から導けます。</p>

            <ContentBox type="theorem" title="Theorem 6.1-2 (ハイネの変換公式)">
                <p><InlineMath math="|z| < 1" />、<InlineMath math="|b| < 1" /> のとき、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &{}_2\phi_1(a,b;c;q,z) \\ &= \frac{(b;q)_\infty\,(az;q)_\infty}{(c;q)_\infty\,(z;q)_\infty} \\ &\quad\times{}_2\phi_1(c/b,z;az;q,b) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="q" /> 二項定理より</p>
                <BlockMath math="\begin{aligned} \frac{(b;q)_n}{(c;q)_n} &= \frac{(b;q)_\infty}{(c;q)_\infty}\cdot \frac{(cq^n;q)_\infty}{(bq^n;q)_\infty} \\ &= \frac{(b;q)_\infty}{(c;q)_\infty} \sum_{m=0}^\infty\frac{(c/b;q)_m}{(q;q)_m}\,b^mq^{nm} \end{aligned}" />
                <p>である。これを代入して和の順序を交換すると、<InlineMath math="n" /> についての和は再び <InlineMath math="q" /> 二項定理で <InlineMath math="(azq^m;q)_\infty/(zq^m;q)_\infty" /> になる。整理すれば右辺を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed"><InlineMath math="q" /> 二項定理の証明では、両辺が同じ関数方程式を満たすことを使います。微分方程式の代わりに、<InlineMath math="z" /> を <InlineMath math="qz" /> に置き換える差分の方程式が活躍するのが、<InlineMath math="q" /> の世界の特徴です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">極限と q ガンマ関数</h2>

            <ContentBox type="proposition" title="Proposition 6.1-1 (超幾何級数への極限)">
                <p><InlineMath math="\alpha, \beta, \gamma > 0" />、<InlineMath math="|z| < 1" /> とする。<InlineMath math="0 < q < 1" />、<InlineMath math="q \to 1" /> で次が成り立つ。</p>
                <BlockMath math="{}_2\phi_1(q^\alpha,q^\beta;q^\gamma;q,z) \to F(\alpha,\beta;\gamma;z)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(q^\alpha;q)_n/(1-q)^n \to (\alpha)_n" /> なので、各項は <InlineMath math="F" /> の項に収束する。<InlineMath math="(1-q^x)/x" /> は <InlineMath math="x > 0" /> で減少するから、各因子の比は <InlineMath math="\max\{1, (\alpha+k)/(\gamma+k)\}" /> などで抑えられる。その積は <InlineMath math="n" /> の多項式の程度なので、<InlineMath math="q" /> によらない優級数がある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">最後に、ガンマ関数の q 類似を定義します。</p>

            <ContentBox type="definition" title="Definition 6.1-3 (q ガンマ関数)">
                <p><InlineMath math="0 < q < 1" />、<InlineMath math="x > 0" /> に対し、次の関数を <b><InlineMath math="q" /> ガンマ関数</b>という。</p>
                <BlockMath math="\Gamma_q(x) = \frac{(q;q)_\infty}{(q^x;q)_\infty}\,(1-q)^{1-x}" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-3 (関数等式)">
                <p><InlineMath math="(q^x;q)_\infty = (1-q^x)(q^{x+1};q)_\infty" /> より、<InlineMath math="\Gamma_q(x+1) = [x]_q\Gamma_q(x)" /> が成り立つ。ただし <InlineMath math="[x]_q = (1-q^x)/(1-q)" /> である。<InlineMath math="\Gamma_q(1) = 1" /> なので、<InlineMath math="\Gamma_q(n+1)" /> は階乗の <InlineMath math="q" /> 類似になる。</p>
            </ContentBox>
            <p className="leading-relaxed">ガンマ関数の関数等式に対応して、<InlineMath math="q" /> ガンマ関数は <InlineMath math="q" /> 整数を掛ける関係を満たします。多くの公式が同じ形で成り立ち、<InlineMath math="q \to 1" /> の極限で古典的な公式に戻ります。</p>
            <p className="leading-relaxed">組合せ論や表現論でもよく現れます。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="分割数と組合せ論">
                <p><InlineMath math="1/(q;q)_\infty" /> を <InlineMath math="q" /> で展開すると、<InlineMath math="q^n" /> の係数は整数 <InlineMath math="n" /> の分割の数になります。オイラーの恒等式やロジャーズ＝ラマヌジャン恒等式は、条件の異なる分割の個数が一致することを表しています。また <InlineMath math="q" /> が素数のべきのとき、<InlineMath math="q" /> 二項係数は有限体上の部分空間の個数を数えます。</p>
            </ContentBox>
            <p className="leading-relaxed">本節では、超幾何関数の理論に離散的な変形があることを見ました。次節では、別の方向への拡張として、非線形の微分方程式から生まれる関数を紹介します。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="q" /> シフト階乗を使って、超幾何級数の <InlineMath math="q" /> 類似が定まる（Definition 6.1-1、Definition 6.1-2）。</li>
                    <li><InlineMath math="q" /> 二項定理からオイラーの恒等式とハイネの変換が従う（Theorem 6.1-1、Theorem 6.1-2）。</li>
                    <li><InlineMath math="q \to 1" /> で古典的な超幾何関数に戻る（Proposition 6.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
