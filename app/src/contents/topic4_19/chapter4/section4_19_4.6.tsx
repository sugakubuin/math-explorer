import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41917 } from '../figures/Figures';

export default function SDEExistence() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">常微分方程式では、係数がリプシッツ連続ならば解がただ1つ存在します。確率微分方程式でも同じことが成り立ちます。証明の方法も、ピカールの逐次近似という同じものです。</p>

            <p className="leading-relaxed">違いは、誤差の評価を道ごとではなく2乗平均で行うことです。伊藤積分の等長性とドゥーブの不等式があれば、常微分方程式の場合とほとんど同じ形の不等式が得られます。この節ではまず道具となる不等式を示し、続いて定理を証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">グロンウォールの不等式</h2>

            <p className="leading-relaxed">ある量が、それ自身の積分で抑えられるとき、指数関数の増大で抑えられます。</p>

            <ContentBox type="lemma" title="Lemma 4.6-1 (グロンウォールの不等式)">
                <p><InlineMath math="g" /> を <InlineMath math="[0,T]" /> 上の有界な非負可測関数とし、定数 <InlineMath math="a, c \geq 0" /> について <InlineMath math="\displaystyle g(t) \leq a + c \int_0^t g(s) \, ds" /> が成り立つとする。このとき <InlineMath math="g(t) \leq a e^{ct}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>右辺の <InlineMath math="g" /> に同じ不等式を代入することを <InlineMath math="n" /> 回繰り返すと、<InlineMath math="g(t)" /> は <InlineMath math="a (ct)^k / k!" /> の <InlineMath math="k < n" /> にわたる和と、<InlineMath math="\sup g" /> に <InlineMath math="(ct)^n / n!" /> を掛けた項の和以下になる。<InlineMath math="n \to \infty" /> とする。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">特に有用なのは、定数項がない場合です。</p>

            <ContentBox type="example" title="Example 4.6-1 (零であることの判定)">
                <p><InlineMath math="a = 0" /> ならば <InlineMath math="g = 0" /> となる。2つの解の差の2乗平均を <InlineMath math="g" /> とすると、この形から一意性が出る。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">存在と一意性</h2>

            <p className="leading-relaxed">係数に次の2つの条件を課します。定数 <InlineMath math="K" /> があって、すべての <InlineMath math="t, x, y" /> で</p>

            <BlockMath math="|b(t,x) - b(t,y)| + |\sigma(t,x) - \sigma(t,y)| \leq K |x - y|" />

            <BlockMath math="|b(t,x)| + |\sigma(t,x)| \leq K (1 + |x|)" />

            <p className="leading-relaxed">が成り立つとします。</p>

            <ContentBox type="theorem" title="Theorem 4.6-1 (強解の存在と一意性)">
                <p>上の条件を満たすボレル関数 <InlineMath math="b, \sigma" /> と、<InlineMath math="B" /> と独立で2乗可積分な初期値 <InlineMath math="\xi" /> について、<InlineMath math="[0,T]" /> 上の強解がただ1つ存在し、次を満たす。</p>
                <BlockMath math="E\Big[ \sup_{t \leq T} X_t^2 \Big] < \infty" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>一意性。<InlineMath math="X, Y" /> を解とし、<InlineMath math="|X|" /> か <InlineMath math="|Y|" /> が <InlineMath math="n" /> に達する時刻を <InlineMath math="\tau" /> とする。<InlineMath math="g(t) = E|X - Y|^2" /> の時刻 <InlineMath math="\min(t,\tau)" /> の値は、コーシー・シュワルツの不等式と等長性より <InlineMath math="\displaystyle 2 K^2 (T+1) \int_0^t g \, ds" /> 以下である。グロンウォールの不等式より <InlineMath math="g = 0" /> で、<InlineMath math="n \to \infty" /> とすればよい。道の連続性より区別できない。</p>
                <p className="mt-2">存在。<InlineMath math="X^0 = \xi" /> とし、次のように定める。</p>
                <BlockMath math="X_t^{n+1} = \xi + \int_0^t b(s, X_s^n) \, ds + \int_0^t \sigma(s, X_s^n) \, dB_s" />
                <p className="mt-2"><InlineMath math="\displaystyle D_n(t) = E \sup_{s \leq t} |X_s^{n+1} - X_s^n|^2" /> とする。ドゥーブの不等式より、定数 <InlineMath math="C" /> があって <InlineMath math="\displaystyle D_n(t) \leq C \int_0^t D_{n-1}(s) \, ds" /> である。<InlineMath math="D_0" /> は有界だから、<InlineMath math="D_n(T)" /> は <InlineMath math="(CT)^n / n!" /> の定数倍以下である。</p>
                <p className="mt-2">チェビシェフの不等式とボレル・カンテリの補題より、<InlineMath math="X^n" /> はほとんど確実に一様収束する。<InlineMath math="L^2" /> の意味でも収束するので、方程式の両辺の極限がとれて、極限は解である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 4.6-1" caption={<>逐次近似。近似の番号が進むと、道は急速に解に近づく。</>}>
                <Fig41917 />
            </Figure>

            <p className="leading-relaxed">誤差が <InlineMath math="1/n!" /> の速さで小さくなるので、収束は非常に速くなります。条件が崩れるとどうなるかは、次の例で分かります。</p>

            <ContentBox type="example" title="Example 4.6-2 (爆発)">
                <p><InlineMath math="\sigma = 0" />、<InlineMath math="b(x) = x^2" />、<InlineMath math="X_0 = 1" /> の解は <InlineMath math="X_t = 1/(1 - t)" /> で、時刻 <InlineMath math="1" /> で無限大に発散する。係数が <InlineMath math="x" /> の1次より速く増えると、解がいつまでも存在するとは限らない。</p>
            </ContentBox>

            <p className="leading-relaxed">初期値への依存も、同じ不等式で評価できます。</p>

            <ContentBox type="proposition" title="Proposition 4.6-1 (初期値への連続依存)">
                <p>定理の条件のもとで、初期値 <InlineMath math="x, y" /> の解を <InlineMath math="X^x, X^y" /> とする。<InlineMath math="t \leq T" /> で次が成り立つ。</p>
                <BlockMath math="E|X_t^x - X_t^y|^2 \leq 3 |x - y|^2 e^{3 K^2 (T+1) t}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>差は初期値の差、ドリフトの差の積分、拡散の差の積分の和である。<InlineMath math="(u+v+w)^2 \leq 3(u^2+v^2+w^2)" /> と等長性より、<InlineMath math="g(t) = E|X_t^x - X_t^y|^2" /> は <InlineMath math="\displaystyle 3|x-y|^2 + 3 K^2 (T+1) \int_0^t g \, ds" /> 以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">リプシッツ条件は十分条件であって、必要条件ではありません。</p>

            <ContentBox type="remark" title="係数の条件を弱める結果">
                <p>実数直線上の方程式では、拡散係数が指数 <InlineMath math="1/2" /> のヘルダー連続でも道ごとの一意性が成り立つという結果が知られています。金融で使われる平方根型の拡散係数は、この場合に当たります。</p>
            </ContentBox>

            <p className="leading-relaxed">存在と一意性が保証されたので、次は具体的な方程式を解きます。</p>

            <p className="leading-relaxed">証明の要は、誤差を時刻ごとの関数とみて、その関数が自身の積分で抑えられることを示す点にあります。この型の評価は、数値解法の誤差の解析や、係数を少し変えたときの解の安定性を調べるときにも、ほとんど同じ形で現れます。常微分方程式の理論を知っていれば、違いは伊藤積分の項を扱う部分だけであることが分かります。</p>

            <p className="leading-relaxed">次の節では、この定理が一意性を保証してくれる具体的な方程式を扱います。</p>

            <ContentBox type="note" title="§4.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>グロンウォールの不等式は、積分不等式を指数型の評価に変える。</li>
                    <li>リプシッツ条件と線形増大条件のもとで、強解はただ1つ存在する。</li>
                    <li>解は初期値に連続に依存する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
