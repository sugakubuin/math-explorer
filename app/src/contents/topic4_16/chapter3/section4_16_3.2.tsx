import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ChebyshevTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">素数定理が証明される半世紀ほど前に、チェビシェフは、素数の個数が <InlineMath math="x/\log x" /> の定数倍で上下からはさめることを証明しました。使う道具は、中央の二項係数だけです。二項係数は素因数分解がよく分かる整数であり、大きさもよく分かるので、素数の情報を取り出す装置になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">二項係数による上下の評価</h2>

            <p className="leading-relaxed">素数を直接数える代わりに、素数の対数を足した量を使うと、計算がきれいになります。</p>

            <ContentBox type="definition" title="Definition 3.2-1 (チェビシェフ関数)">
                <p>実数 <InlineMath math="x" /> に対して、次の2つの関数を<b>チェビシェフ関数</b>（Chebyshev functions）という。</p>
                <BlockMath math="\begin{aligned} \theta(x) &= \sum_{p \leq x} \log p, \\ \psi(x) &= \sum_{p^k \leq x} \log p \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (10での値)">
                <p><InlineMath math="\theta(10) = \log (2 \cdot 3 \cdot 5 \cdot 7) = \log 210" /> である。<InlineMath math="\psi(10)" /> は <InlineMath math="4, 8, 9" /> の分も数えるので <InlineMath math="\log 2520" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">まず、<InlineMath math="\theta" /> の上からの評価を示します。素数の積が二項係数を割ることを使います。</p>

            <ContentBox type="lemma" title="Lemma 3.2-1 (素数の積の上界)">
                <p><InlineMath math="x \geq 1" /> に対して <InlineMath math="\theta(x) \leq 2 x \log 2" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>正の整数 <InlineMath math="n" /> について <InlineMath math="\displaystyle \prod_{p \leq n} p \leq 4^n" /> を帰納法で示せばよい。<InlineMath math="n \leq 2" /> は明らかで、<InlineMath math="n \geq 4" /> が偶数なら <InlineMath math="n - 1" /> の場合と同じである。<InlineMath math="n = 2m + 1" /> とする。<InlineMath math="m + 1 < p \leq 2m + 1" /> の素数は <InlineMath math="\displaystyle \binom{2m+1}{m}" /> の分子にだけ現れるので、その積は二項係数を割る。この二項係数は <InlineMath math="4^m" /> 以下だから、帰納法の仮定と合わせて、積は <InlineMath math="4^{m+1} \cdot 4^m = 4^n" /> 以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">下からの評価には、中央の二項係数の素因数分解を使います。</p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (チェビシェフの定理)">
                <p>正の定数 <InlineMath math="c_1, c_2" /> があって、すべての <InlineMath math="x \geq 2" /> で次が成り立つ。</p>
                <BlockMath math="c_1 \frac{x}{\log x} \leq \pi(x) \leq c_2 \frac{x}{\log x}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>下からの評価を示す。ルジャンドルの公式（2-7 整数論I の Theorem 3.3-1）から、<InlineMath math="\displaystyle \binom{2n}{n}" /> を割る素数冪は <InlineMath math="2n" /> 以下である。よって</p>
                <BlockMath math="\frac{4^n}{2n+1} \leq \binom{2n}{n} \leq (2n)^{\pi(2n)}" />
                <p className="mt-2">である。<InlineMath math="n = \lfloor x/2 \rfloor" /> として対数をとると、十分大きい <InlineMath math="x" /> で <InlineMath math="\pi(x) \geq \pi(2n) \geq c \, x/\log x" /> となる定数 <InlineMath math="c > 0" /> がある。残りの有界な範囲では <InlineMath math="\pi(x) \geq 1" /> だから、定数を小さくとればよい。</p>
                <p className="mt-2">上からの評価を示す。<InlineMath math="\sqrt{x} < p \leq x" /> の素数は <InlineMath math="\log p > (\log x)/2" /> を満たすので</p>
                <BlockMath math="\pi(x) \leq \sqrt{x} + \frac{2 \theta(x)}{\log x}" />
                <p className="mt-2">である。Lemma 3.2-1 と <InlineMath math="\sqrt{x} \leq C x/\log x" /> から主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">補題の証明は、区間の素数がすべて1つの二項係数を割る、という観察に尽きます。大きすぎず小さすぎない整数を1つ見つけることが、素数の個数を抑える鍵でした。次の定理では、同じ二項係数を逆向きにも使います。</p>

            <ContentBox type="example" title="Example 3.2-2 (100での比較)">
                <p><InlineMath math="x = 100" /> では <InlineMath math="\pi(x) = 25" /> で、<InlineMath math="x / \log x" /> は約 <InlineMath math="21.7" /> である。比は約 <InlineMath math="1.15" /> になる。</p>
            </ContentBox>

            <p className="leading-relaxed">定数の間の幅を限りなく <InlineMath math="1" /> に近づけられる、というのが素数定理です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">チェビシェフ関数</h2>

            <p className="leading-relaxed">素数定理を証明するときは、<InlineMath math="\pi(x)" /> よりも <InlineMath math="\theta(x)" /> や <InlineMath math="\psi(x)" /> を扱う方が便利です。次の命題は、どれを調べても同じであることを述べています。</p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (3つの関数の同値性)">
                <p><InlineMath math="x \to \infty" /> のとき、次の3つは同値である。</p>
                <p className="mt-2">(1) <InlineMath math="\pi(x) \sim x/\log x" /></p>
                <p className="mt-2">(2) <InlineMath math="\theta(x) \sim x" /></p>
                <p className="mt-2">(3) <InlineMath math="\psi(x) \sim x" /></p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\psi(x) - \theta(x)" /> は <InlineMath math="\theta(x^{1/k})" />（<InlineMath math="2 \leq k \leq \log_2 x" />）の和だから、Lemma 3.2-1 より <InlineMath math="O(\sqrt{x} \log x)" /> である。よって (2) と (3) は同値である。</p>
                <p className="mt-2">次に <InlineMath math="\theta(x) \leq \pi(x) \log x" /> である。また <InlineMath math="0 < \varepsilon < 1" /> に対して</p>
                <BlockMath math="\theta(x) \geq (1 - \varepsilon) (\log x) (\pi(x) - x^{1-\varepsilon})" />
                <p className="mt-2">である。Theorem 3.2-1 より <InlineMath math="x^{1-\varepsilon}" /> は <InlineMath math="\pi(x)" /> より小さい位数なので、<InlineMath math="\theta(x)/x" /> と <InlineMath math="\pi(x) \log x / x" /> の比は <InlineMath math="1" /> に収束する。よって (1) と (2) は同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">下からの評価では、二項係数が大きいことから、多くの素数がなければならないと結論しました。上からの評価では、素数が多すぎると積が大きくなりすぎると結論しています。同じ対象を両側から使うところが、この証明の巧みな点です。実際の値と比べます。</p>

            <ContentBox type="example" title="Example 3.2-3 (100での3つの値)">
                <p><InlineMath math="x = 100" /> では、<InlineMath math="\theta(100)" /> は約 <InlineMath math="83.7" />、<InlineMath math="\psi(100)" /> は約 <InlineMath math="94.0" /> である。<InlineMath math="\pi(x) \log x" /> は約 <InlineMath math="115" /> で、<InlineMath math="\psi" /> が最も <InlineMath math="x" /> に近い。</p>
            </ContentBox>

            <p className="leading-relaxed">この同値性のおかげで、次の節では、素数の個数を直接扱わずに、素数の対数の和を調べます。対数の重みを付けた和は、ゼータ関数の対数微分の係数としてそのまま現れるので、解析と相性がよいのです。重みを付けることは、数える対象を変えるのではなく、見やすくするための工夫です。</p>

            <ContentBox type="remark" title="ベルトランの仮説">
                <p>チェビシェフは同じ方法で、<InlineMath math="n \geq 1" /> に対して <InlineMath math="n < p \leq 2n" /> となる素数 <InlineMath math="p" /> があるという、ベルトランの仮説も証明しました。エルデシュは19歳のとき、二項係数の素因数を丁寧に数える短い別証明を与えています。</p>
            </ContentBox>

            <p className="leading-relaxed">チェビシェフの方法は初等的で、素数の個数の大きさの程度を決定しました。しかし、比が1に収束することまでは、この方法では示せません。そこから先へ進むために、次の節では複素変数の関数を使います。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>素数の積は <InlineMath math="4^n" /> 以下で、中央の二項係数は <InlineMath math="4^n/(2n+1)" /> 以上である。</li>
                    <li><InlineMath math="\pi(x)" /> は <InlineMath math="x/\log x" /> の定数倍で上下からはさまれる（Theorem 3.2-1）。</li>
                    <li>素数定理は <InlineMath math="\theta(x) \sim x" /> や <InlineMath math="\psi(x) \sim x" /> と同値である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
