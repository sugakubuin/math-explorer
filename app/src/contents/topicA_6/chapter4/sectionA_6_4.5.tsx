import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RootsOfCyclicCodes() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ここまでの巡回符号は、生成多項式 <InlineMath math="g" /> を、<InlineMath math="x^n - 1" /> の因子として選ぶことで定めてきました。しかし、<InlineMath math="x^n - 1" /> は、<InlineMath math="\mathbb{F}_q" /> の上では、複雑に因数分解されます。そのため、<InlineMath math="g" /> の最小距離を、係数から直接調べるのは難しい作業でした。</p>

            <p className="leading-relaxed">この節では、<InlineMath math="x^n - 1" /> を、<InlineMath math="\mathbb{F}_q" /> の拡大体の上で、1 次式の積に分解します。すると、生成多項式は、その根の集合で完全に決まります。巡回符号を根の集合で特徴づけると、次の章の BCH 符号のように、「連続する根をもつ」という条件から、最小距離を評価できるようになります。ここで使う拡大体の性質は、体論の有限体の理論のうち、乗法群の巡回性とフロベニウス写像です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="x^n - 1" /> の根</h2>

            <p className="leading-relaxed">以下、<InlineMath math="\gcd(n, q) = 1" /> とします。この仮定が必要なのは、<InlineMath math="n" /> が <InlineMath math="q" /> の素因数をもつと、<InlineMath math="x^n - 1" /> が重根をもち、根が <InlineMath math="n" /> 個そろわないからです。</p>

            <ContentBox type="theorem" title="Theorem 4.5-1 (x^n - 1 の根)">
                <p><InlineMath math="\gcd(n, q) = 1" /> とし、<InlineMath math="m" /> を、<InlineMath math="q^m \equiv 1 \pmod n" /> となる最小の正整数とする。このとき、<InlineMath math="\mathbb{F}_{q^m}" /> に位数 <InlineMath math="n" /> の元 <InlineMath math="\alpha" /> が存在し、次が成り立つ。</p>
                <BlockMath math="x^n - 1 = \prod_{i=0}^{n-1} (x - \alpha^i)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="q^m \equiv 1 \pmod n" /> より、<InlineMath math="n \mid q^m - 1" /> である。3-10 体論I の Proposition 4.1-2 により、<InlineMath math="\mathbb{F}_{q^m}^{\times}" /> は位数 <InlineMath math="q^m - 1" /> の巡回群なので、その位数 <InlineMath math="n" /> の約数ごとに、位数がちょうどその数の元がある。位数 <InlineMath math="n" /> の元を 1 つとって <InlineMath math="\alpha" /> とする。</p>
                <p className="mt-2"><InlineMath math="\alpha^0, \alpha^1, \ldots, \alpha^{n-1}" /> は、<InlineMath math="\alpha" /> の位数が <InlineMath math="n" /> なので、互いに異なる。また、どれも <InlineMath math="(\alpha^i)^n = 1" /> を満たすので、<InlineMath math="x^n - 1" /> の根である。<InlineMath math="x^n - 1" /> は <InlineMath math="n" /> 次式で、相異なる <InlineMath math="n" /> 個の根をもつので、これらの 1 次式の積に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">このようにとった <InlineMath math="\alpha" /> と <InlineMath math="m" /> に、名前を付けておきます。<InlineMath math="m" /> は、<InlineMath math="\mathbb{F}_q" /> から出発して、<InlineMath math="x^n - 1" /> の根を含むところまで拡大するのに必要な、拡大次数です。</p>

            <ContentBox type="definition" title="Definition 4.5-1 (原始 n 乗根)">
                <p><InlineMath math="\gcd(n, q) = 1" /> のとき、Theorem 4.5-1 の位数 <InlineMath math="n" /> の元 <InlineMath math="\alpha" /> を、<b>原始 <InlineMath math="n" /> 乗根</b>という。また、<InlineMath math="q^m \equiv 1 \pmod n" /> となる最小の正整数 <InlineMath math="m" /> を、<b><InlineMath math="q" /> に関する <InlineMath math="n" /> の位数</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-1 (n = 7 と n = 15)">
                <p><InlineMath math="q = 2" />、<InlineMath math="n = 7" /> とする。<InlineMath math="2^1 = 2,\ 2^2 = 4,\ 2^3 = 8 \equiv 1 \pmod 7" /> なので、<InlineMath math="m = 3" /> である。原始 7 乗根 <InlineMath math="\alpha \in \mathbb{F}_8" /> は、<InlineMath math="x^3 + x + 1" /> の根にとれる。7 は素数なので、<InlineMath math="\mathbb{F}_8" /> の 0 でない元は、1 以外のすべてが位数 7 をもつ。</p>
                <p className="mt-2"><InlineMath math="n = 15" /> のとき、<InlineMath math="2^4 = 16 \equiv 1 \pmod{15}" /> で、それより小さい冪は 1 にならないので、<InlineMath math="m = 4" /> である。原始 15 乗根は <InlineMath math="\mathbb{F}_{16}" /> の元で、<InlineMath math="x^4 + x + 1" /> の根にとれる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">円分類と根による特徴づけ</h2>

            <p className="leading-relaxed"><InlineMath math="\mathbb{F}_q" /> の上の多項式では、<InlineMath math="\alpha^s" /> が根なら、フロベニウス写像（<InlineMath math="q" /> 乗）で移った <InlineMath math="\alpha^{sq}, \alpha^{sq^2}, \ldots" /> も、同時に根になります。これらの指数をまとめたものが、次の円分類です。</p>

            <ContentBox type="definition" title="Definition 4.5-2 (円分類)">
                <p><InlineMath math="s \in \mathbb{Z}/n\mathbb{Z}" /> に対し、次の集合を、<InlineMath math="s" /> を含む<b>円分類</b>（えんぶんるい、cyclotomic coset）という。</p>
                <BlockMath math="C_s = \{\, s q^j \bmod n \mid j = 0, 1, 2, \ldots \,\}" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-2 (q = 2 の円分類)">
                <p><InlineMath math="n = 7" /> のとき、<InlineMath math="C_1 = \{1, 2, 4\}" />（<InlineMath math="4 \cdot 2 = 8 \equiv 1" /> で元に戻る）、<InlineMath math="C_3 = \{3, 6, 5\}" />（<InlineMath math="5 \cdot 2 = 10 \equiv 3" />）、<InlineMath math="C_0 = \{0\}" /> である。<InlineMath math="\mathbb{Z}/7" /> は、</p>
                <BlockMath math="\{0\},\quad \{1, 2, 4\},\quad \{3, 5, 6\}" />
                <p>の 3 個の円分類に分かれる。</p>
                <p className="mt-2"><InlineMath math="n = 15" /> のときは、次の 5 個に分かれる。</p>
                <BlockMath math="\{0\},\ \{1, 2, 4, 8\},\ \{3, 6, 12, 9\},\ \{5, 10\},\ \{7, 14, 13, 11\}" />
            </ContentBox>

            <p className="leading-relaxed">円分類に属する指数の根を、すべて集めて積をとると、<InlineMath math="\mathbb{F}_q" /> の上の多項式になります。それが既約で、しかも <InlineMath math="\alpha^s" /> の最小多項式になることを示します。</p>

            <ContentBox type="proposition" title="Proposition 4.5-1 (円分類と最小多項式)">
                <p>円分類 <InlineMath math="C_s" /> に対し、次の多項式は <InlineMath math="\mathbb{F}_q[x]" /> の既約多項式で、<InlineMath math="\alpha^s" /> の <InlineMath math="\mathbb{F}_q" /> 上の最小多項式である。</p>
                <BlockMath math="M_s(x) = \prod_{j \in C_s} (x - \alpha^j)" />
                <p>さらに、<InlineMath math="x^n - 1" /> は、相異なる円分類の <InlineMath math="M_s" /> の積である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="C_s" /> は <InlineMath math="q" /> 倍で閉じているので、<InlineMath math="M_s(x)^q" /> の根の集合は、<InlineMath math="M_s" /> の根の集合に等しい。フロベニウス写像は、係数を <InlineMath math="q" /> 乗する写像で、<InlineMath math="M_s" /> の各係数 <InlineMath math="a" /> は <InlineMath math="a^q = a" /> を満たす。したがって、<InlineMath math="a \in \mathbb{F}_q" /> で、<InlineMath math="M_s \in \mathbb{F}_q[x]" /> である。</p>
                <p className="mt-2"><InlineMath math="\alpha^s" /> の最小多項式を <InlineMath math="\mu" /> とする。<InlineMath math="M_s \in \mathbb{F}_q[x]" /> かつ <InlineMath math="M_s(\alpha^s) = 0" /> なので、<InlineMath math="\mu \mid M_s" /> である。逆に、<InlineMath math="\mu" /> は <InlineMath math="\mathbb{F}_q" /> 上の多項式で、<InlineMath math="\mu(\alpha^s) = 0" /> なので、フロベニウス写像を繰り返すと <InlineMath math="\mu(\alpha^{sq^j}) = \mu(\alpha^s)^{q^j} = 0" /> である。よって、<InlineMath math="\mu" /> は <InlineMath math="M_s" /> のすべての根をもち、<InlineMath math="M_s \mid \mu" /> である。両方向を合わせて <InlineMath math="M_s = \mu" /> となり、これは最小多項式なので既約である。</p>
                <p className="mt-2">最後に、円分類は <InlineMath math="\mathbb{Z}/n" /> を分割するので、Theorem 4.5-1 の積 <InlineMath math="\displaystyle \prod_{i=0}^{n-1}(x - \alpha^i)" /> を、円分類ごとにまとめれば、<InlineMath math="x^n - 1" /> は <InlineMath math="M_s" /> の積になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="n = 7" />、<InlineMath math="q = 2" /> の場合に、この 3 つの多項式を実際に求めておきます。</p>

            <ContentBox type="example" title="Example 4.5-3 (n = 7 の M_s)">
                <p><InlineMath math="\alpha" /> を <InlineMath math="x^3 + x + 1" /> の根とすると、Example 4.5-2 の円分類から、次の 3 つが得られる。</p>
                <BlockMath math="\begin{aligned} M_0 &= x + 1, \\ M_1 &= (x - \alpha)(x - \alpha^2)(x - \alpha^4) = x^3 + x + 1, \\ M_3 &= (x - \alpha^3)(x - \alpha^5)(x - \alpha^6) = x^3 + x^2 + 1 \end{aligned}" />
                <p><InlineMath math="M_3" /> は、<InlineMath math="x = \alpha^3" /> を代入して確かめられる。<InlineMath math="\alpha^3 = \alpha + 1" /> より <InlineMath math="\alpha^6 = \alpha^2 + 1" /> であり、<InlineMath math="1 + \alpha^6 + \alpha^9 = 1 + (\alpha^2 + 1) + \alpha^2 = 0" /> となる。</p>
                <p className="mt-2">3 つの積は、次のとおり <InlineMath math="x^7 + 1" /> に等しい（2 元では符号は無視できる）。</p>
                <BlockMath math="(x^3 + x + 1)(x^3 + x^2 + 1) = x^6 + x^5 + x^4 + x^3 + x^2 + x + 1" />
                <p>これに <InlineMath math="x + 1" /> をかけると <InlineMath math="x^7 + 1" /> になる。</p>
            </ContentBox>

            <p className="leading-relaxed">いよいよ、巡回符号を根の集合で特徴づけます。生成多項式 <InlineMath math="g" /> は、<InlineMath math="x^n - 1" /> の約数なので、Theorem 4.5-1 により、いくつかの <InlineMath math="x - \alpha^i" /> の積です。その指数の集合 <InlineMath math="Z" /> が、符号を決めます。</p>

            <ContentBox type="theorem" title="Theorem 4.5-2 (巡回符号の根による特徴づけ)">
                <p>長さ <InlineMath math="n" />（<InlineMath math="\gcd(n, q) = 1" />）の <InlineMath math="q" /> 元巡回符号 <InlineMath math="C" /> は、円分類の和集合である <InlineMath math="Z \subset \mathbb{Z}/n" /> が定まり、次が成り立つ。</p>
                <BlockMath math="c(x) \in C \iff c(\alpha^i) = 0 \quad (i \in Z)" />
                <p>このとき、生成多項式は <InlineMath math="\displaystyle g(x) = \prod_{i \in Z} (x - \alpha^i)" /> で、次元は <InlineMath math="\dim C = n - |Z|" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="C" /> の生成多項式を <InlineMath math="g" /> とすると、<InlineMath math="g \mid x^n - 1" /> である。<InlineMath math="x^n - 1" /> は、Theorem 4.5-1 により、相異なる 1 次式の積なので、<InlineMath math="\displaystyle g = \prod_{i \in Z} (x - \alpha^i)" /> となる <InlineMath math="Z \subset \mathbb{Z}/n" /> がある。<InlineMath math="g \in \mathbb{F}_q[x]" /> なので、<InlineMath math="g(\alpha^i) = 0" /> ならば <InlineMath math="g(\alpha^{iq}) = g(\alpha^i)^q = 0" /> で、<InlineMath math="Z" /> は <InlineMath math="q" /> 倍で閉じ、円分類の和集合になる。</p>
                <p className="mt-2">Theorem 4.2-1 により、<InlineMath math="c \in C" /> は <InlineMath math="g \mid c" /> と同値である。<InlineMath math="g" /> は相異なる 1 次式の積なので、<InlineMath math="g \mid c" /> は、<InlineMath math="c(\alpha^i) = 0\ (i \in Z)" /> と同値である。次元は <InlineMath math="k = n - \deg g = n - |Z|" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ハミング符号とシンプレックス符号が、根の集合でどう表されるかを見ておきます。</p>

            <ContentBox type="example" title="Example 4.5-4 (ハミング符号とシンプレックス符号)">
                <p>長さ 7 の 2 元巡回符号を、Example 4.5-3 の記号で考える。<InlineMath math="g = M_1 = x^3 + x + 1" /> の符号は、<InlineMath math="Z = \{1, 2, 4\}" /> で、次元は <InlineMath math="7 - 3 = 4" /> である。これが、<InlineMath math="[7, 4]" /> ハミング符号である。</p>
                <p className="mt-2">その双対符号は、検査多項式 <InlineMath math="h = 1 + x + x^2 + x^4" /> の逆数多項式 <InlineMath math="1 + x^2 + x^3 + x^4 = (x + 1)(x^3 + x + 1)" /> が生成する。したがって、根の集合は <InlineMath math="Z = \{0, 1, 2, 4\}" /> で、次元は <InlineMath math="7 - 4 = 3" /> である。これは、全ての 0 でない符号語の重みが 4 の <InlineMath math="[7, 3, 4]" /> シンプレックス符号である。</p>
            </ContentBox>

            <p className="leading-relaxed">この例のように、符号の次元は、根の集合の大きさだけで決まります。この見方を、符号の設計の観点から整理しておきます。</p>

            <ContentBox type="remark" title="根の集合で符号を設計する見方">
                <p>Theorem 4.5-2 により、巡回符号の設計は、「どの円分類を根に含めるか」という選択になります。根を多く含めるほど、次元は小さくなり、一方で、最小距離は大きくできます。</p>
                <p>どの根の集合が、どの最小距離を与えるかは、一般には簡単に分かりません。次の章では、「連続した番号の根をもつ」という条件に絞ることで、根の個数から最小距離の下限を保証できる BCH 符号を構成します。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、巡回符号が、拡大体の根の集合で完全に決まることを示しました。次の章では、この道具を使って、誤りの個数を指定して設計できる BCH 符号を扱います。</p>

            <ContentBox type="note" title="§4.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\gcd(n, q) = 1" /> のとき、<InlineMath math="x^n - 1" /> は <InlineMath math="\mathbb{F}_{q^m}" /> の上で、原始 <InlineMath math="n" /> 乗根 <InlineMath math="\alpha" /> の冪を根とする 1 次式の積になる（Theorem 4.5-1）。</li>
                    <li>根の指数は円分類にまとまり、<InlineMath math="M_s" /> は <InlineMath math="\mathbb{F}_q" /> 上の既約多項式である（Proposition 4.5-1）。</li>
                    <li>巡回符号は根の集合 <InlineMath math="Z" /> で決まり、<InlineMath math="\dim C = n - |Z|" /> である（Theorem 4.5-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
