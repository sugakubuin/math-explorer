import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function JacobiTripleProduct() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">テータ関数は零点の位置がわかっているので、無限積に分解できるはずです。それを正確に述べるのが、ヤコビの三重積公式です。本節の後半では、整数を平方数の和で表す方法の数え上げに応用します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">有理関数を零点で因数分解するように、整関数も零点の情報から積に分解できます。ただし、零点の位置だけでは、零点をもたない因子が決まりません。その因子を正確に定めるところが、この公式の本質です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">三重積公式</h2>

            <ContentBox type="theorem" title="Theorem 6.4-1 (ヤコビの三重積公式)">
                <p><InlineMath math="|q| < 1" />、<InlineMath math="w \ne 0" /> に対して次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &\sum_{n \in \mathbb{Z}}q^{n^2}w^n \\ &= \prod_{n=1}^\infty(1 - q^{2n})(1 + q^{2n-1}w)(1 + q^{2n-1}w^{-1}) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle P(w) = \prod(1 + q^{2n-1}w)(1 + q^{2n-1}w^{-1})" /> とおく。因子をずらすと <InlineMath math="P(q^2w) = P(w)/(qw)" /> である。ローラン展開 <InlineMath math="\displaystyle P = \sum c_nw^n" /> に代入して係数を比べると <InlineMath math="c_{n+1} = q^{2n+1}c_n" />、よって <InlineMath math="c_n = c_0q^{n^2}" /> である。したがって、<InlineMath math="q" /> だけの関数 <InlineMath math="T(q)" /> により <InlineMath math="\displaystyle \sum q^{n^2}w^n = T(q)P(w)" /> と書ける。</p>
                <p><InlineMath math="T" /> を決める。<InlineMath math="w = i" /> を代入した式と、<InlineMath math="q" /> を <InlineMath math="q^4" />、<InlineMath math="w" /> を <InlineMath math="-1" /> にした式は、左辺がともに <InlineMath math="\displaystyle \sum(-1)^mq^{4m^2}" /> となる。右辺を比べると</p>
                <BlockMath math="\frac{T(q)}{T(q^4)} = \prod_{n=1}^\infty\frac{1 - q^{2n}}{1 - q^{8n}}" />
                <p>を得る。よって <InlineMath math="\displaystyle T(q)/\prod(1 - q^{2n})" /> は <InlineMath math="q" /> を <InlineMath math="q^4" /> にしても変わらない。くり返すと <InlineMath math="q^{4^k} \to 0" /> での値 <InlineMath math="1" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この公式に <InlineMath math="w = e^{2\pi iv}" /> を代入すると、4つのテータ関数の積表示が得られます。</p>

            <ContentBox type="corollary" title="Corollary 6.4-1 (テータ関数の無限積)">
                <p><InlineMath math="\displaystyle G = \prod_{n=1}^\infty(1 - q^{2n})" />、<InlineMath math="c = \cos 2\pi v" /> とすると、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \theta_1(v) &= 2Gq^{1/4}\sin\pi v\prod(1 - 2q^{2n}c + q^{4n}) \\ \theta_2(v) &= 2Gq^{1/4}\cos\pi v\prod(1 + 2q^{2n}c + q^{4n}) \\ \theta_3(v) &= G\prod(1 + 2q^{2n-1}c + q^{4n-2}) \\ \theta_4(v) &= G\prod(1 - 2q^{2n-1}c + q^{4n-2}) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="w = e^{2\pi iv}" /> を Theorem 6.4-1 に代入すると <InlineMath math="\theta_3" /> の式を得る。他は Proposition 6.1-1 のずらしを適用する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">積の表示では、どこで関数が <InlineMath math="0" /> になるかが一目でわかります。各因子が <InlineMath math="0" /> になる条件を調べれば、零点の位置の定理が再び確かめられます。和の表示は微分や係数の比較に、積の表示は零点や対数の計算に向いています。</p>

            <p className="leading-relaxed">積の形からは、微分の値も計算できます。</p>

            <ContentBox type="corollary" title="Corollary 6.4-2 (ヤコビの微分公式)">
                <p>次が成り立つ。</p>
                <BlockMath math="\theta_1'(0) = \pi\,\theta_2\,\theta_3\,\theta_4" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Corollary 6.4-1 より <InlineMath math="\theta_1'(0) = 2\pi q^{1/4}G^3" /> である。一方 <InlineMath math="\theta_2\theta_3\theta_4" /> は <InlineMath math="2q^{1/4}G^3" /> に <InlineMath math="\displaystyle \prod\{(1 + q^{2n})(1 + q^{2n-1})(1 - q^{2n-1})\}^2" /> を掛けたものである。ここで <InlineMath math="\displaystyle \prod(1 - q^n) = \prod(1 - q^{2n})(1 - q^{2n-1})" /> と <InlineMath math="\displaystyle \prod(1 + q^n)(1 - q^n) = \prod(1 - q^{2n})" /> を合わせると、オイラーの恒等式 <InlineMath math="\displaystyle \prod(1 + q^n)(1 - q^{2n-1}) = 1" /> を得る。よってこの積は <InlineMath math="1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">三重積公式は、特殊な値を代入するだけで多くの恒等式を生みます。</p>

            <ContentBox type="example" title="Example 6.4-1 (オイラーの五角数定理)">
                <p>Theorem 6.4-1 で <InlineMath math="q" /> を <InlineMath math="q^{3/2}" />、<InlineMath math="w" /> を <InlineMath math="-q^{1/2}" /> に置き換えると、次の恒等式を得る。</p>
                <BlockMath math="\prod_{n=1}^\infty(1 - q^n) = \sum_{n \in \mathbb{Z}}(-1)^nq^{n(3n+1)/2}" />
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">このように、1つの公式から数論的な恒等式が次々に得られます。解析的な関数の性質が、整数についての事実に翻訳されるのです。次の応用でも、級数の係数を比べることが鍵になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">2つの平方数の和</h2>
            <p className="leading-relaxed"><InlineMath math="\theta_3(0)^k" /> を展開すると、<InlineMath math="q^N" /> の係数は <InlineMath math="N" /> を <InlineMath math="k" /> 個の整数の2乗の和で表す方法の数 <InlineMath math="r_k(N)" /> です。</p>

            <ContentBox type="theorem" title={<span>Theorem 6.4-2 (<InlineMath math="\theta_3^2" /> の展開)</span>}>
                <p>次が成り立つ。</p>
                <BlockMath math="\theta_3^2 = 1 + 4\sum_{n=1}^\infty\frac{q^n}{1 + q^{2n}}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず <InlineMath math="0 < |q| < 1" /> とし、<InlineMath math="g(v) = \theta_3(v)/\theta_4(v)" /> のフーリエ係数 <InlineMath math="c_n" /> を求める。<InlineMath math="g(v + 1) = g(v)" />、<InlineMath math="g(v + \tau) = -g(v)" /> である。<InlineMath math="g(v)e^{-2n\pi iv}" /> を、極 <InlineMath math="\tau/2" /> を含む周期平行四辺形の周で積分すると、積分の値は <InlineMath math="c_n(1 + q^{-2n})" /> となる。極の留数は Proposition 6.1-1 と Corollary 6.4-2 から <InlineMath math="1/(\pi i\theta_3\theta_4)" /> に <InlineMath math="q^{-n}" /> を掛けたものである。よって</p>
                <BlockMath math="c_n = \frac{2}{\theta_3\theta_4}\cdot\frac{q^n}{1 + q^{2n}}" />
                <p>を得る。<InlineMath math="v = 0" /> での <InlineMath math="\displaystyle g(0) = \sum c_n" /> より <InlineMath math="\displaystyle \theta_3^2 = 2\sum_nq^n/(1 + q^{2n})" /> となり、<InlineMath math="\pm n" /> の項は等しいので主張が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">右辺をべき級数に展開すると、約数の個数が現れます。</p>

            <ContentBox type="corollary" title="Corollary 6.4-3 (2平方和の個数)">
                <p><InlineMath math="N \ge 1" /> の正の約数のうち、<InlineMath math="4" /> で割って <InlineMath math="1" />、<InlineMath math="3" /> 余るものの個数をそれぞれ <InlineMath math="d_1, d_3" /> とすると、次が成り立つ。</p>
                <BlockMath math="r_2(N) = 4(d_1 - d_3)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle q^n/(1 + q^{2n}) = \sum_{m \ge 0}(-1)^mq^{n(2m+1)}" /> である。<InlineMath math="q^N" /> の係数は、<InlineMath math="N" /> の奇数の約数 <InlineMath math="d = 2m + 1" /> についての <InlineMath math="(-1)^m" /> の和で、<InlineMath math="d_1 - d_3" /> に等しい。Theorem 6.4-2 と比べる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">素数の場合には、フェルマーの有名な定理が得られます。</p>

            <ContentBox type="example" title="Example 6.4-2 (素数を2平方の和で表す)">
                <p>奇素数 <InlineMath math="p" /> の約数は <InlineMath math="1, p" /> である。<InlineMath math="p \equiv 1 \pmod 4" /> なら <InlineMath math="r_2(p) = 8" /> で、<InlineMath math="p = a^2 + b^2" /> と表せる。<InlineMath math="p \equiv 3 \pmod 4" /> なら <InlineMath math="r_2(p) = 0" /> である。たとえば <InlineMath math="5 = (\pm1)^2 + (\pm2)^2" /> の順序を込めた表し方は <InlineMath math="8" /> 通りである。</p>
            </ContentBox>
            <p className="leading-relaxed">2平方和の定理は、素数が2つの平方数の和になるかどうかを、余りの条件だけで判定します。テータ関数は、その表し方の個数まで正確に教えてくれます。存在だけでなく個数がわかることが、母関数を使う方法の強みです。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="積と和が出会うとき">
                <p>三重積公式のような「無限積 <InlineMath math="=" /> 無限和」の等式は、整数の分割や表し方の数え上げに直接つながります。左右の一方は零点の情報を、他方はフーリエ係数の情報をもっているからです。現代では、アフィン・リー代数の指標公式として一般化されています。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>テータ関数は無限積に分解できる（Theorem 6.4-1、Corollary 6.4-1）。</li>
                    <li><InlineMath math="\theta_1'(0) = \pi\theta_2\theta_3\theta_4" /> が成り立つ（Corollary 6.4-2）。</li>
                    <li><InlineMath math="\theta_3^2" /> の展開から、2平方和の個数の公式が得られる（Theorem 6.4-2、Corollary 6.4-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
