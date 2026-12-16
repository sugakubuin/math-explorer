import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_5_1 } from '../figures/Figures';

export default function SieveOfEratosthenesAndPrimeDistribution() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §3.4 で素数が無限にあることがわかりました。本節では、ある範囲の素数をすべて求める古典的なアルゴリズムであるエラトステネスの篩を学び、そのあと素数がどのくらいの密度で分布しているかを調べます。素数の間隔はいくらでも大きくなる一方で、全体としては素数定理という美しい法則に従います。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">エラトステネスの篩</h2>

            <p>
                <InlineMath math="100" /> 以下の素数をすべて求めるのに、一つずつ素数判定（Example 3.1-4）をするのは手間がかかります。そこで発想を逆にして、合成数を消していきます。
            </p>

            <ContentBox type="definition" title="Definition 3.5-1 (エラトステネスの篩)">
                <p><InlineMath math="2" /> 以上 <InlineMath math="n" /> 以下の整数を並べ、<InlineMath math="\sqrt{n}" /> 以下の素数 <InlineMath math="p" /> を小さい順にとって、<InlineMath math="p" /> 自身を除く <InlineMath math="p" /> の倍数をすべて消していく手順を<b>エラトステネスの篩（sieve of Eratosthenes）</b>という。<InlineMath math="\sqrt{n}" /> 以下の素数は、篩を進めながら「まだ消されていない最小の数」として順に得られる。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 3.5-1 (<InlineMath math="50" /> 以下の素数)</span>}>
                <p><InlineMath math="n = 50" /> のとき <InlineMath math="\sqrt{50} < 8" /> なので、<InlineMath math="2, 3, 5, 7" /> の倍数を消す。</p>
                <p className="mt-2">(1) <InlineMath math="2" /> を残して <InlineMath math="4, 6, 8, \ldots, 50" /> を消す。</p>
                <p className="mt-2">(2) 残った数で <InlineMath math="2" /> の次に小さい <InlineMath math="3" /> を残して <InlineMath math="9, 15, 21, 27, 33, 39, 45" /> を消す（<InlineMath math="6, 12, \ldots" /> はすでに消えている）。</p>
                <p className="mt-2">(3) 同様に <InlineMath math="5" /> の倍数 <InlineMath math="25, 35" />、<InlineMath math="7" /> の倍数 <InlineMath math="49" /> を消す。</p>
                <p className="mt-2">残る数は <InlineMath math="2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47" /> の <InlineMath math="15" /> 個である。</p>

            </ContentBox>

            <Figure label="Figure 3.5-1" caption={<>エラトステネスの篩。<InlineMath math="2,3,5,7" /> の倍数を消すと、<InlineMath math="50" /> 以下の素数が残る。</>}>
                <Fig3_5_1 />
            </Figure>

            <p>
                なぜ <InlineMath math="\sqrt{n}" /> 以下の素数の倍数だけを消せばよいのか、また残った数が本当にすべて素数なのかを証明します。
            </p>

            <ContentBox type="proposition" title="Proposition 3.5-1 (篩の正しさ)">
                <p>エラトステネスの篩で最後に残る数は、<InlineMath math="n" /> 以下の素数全体とちょうど一致する。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>素数が消されないことを示す。篩で消されるのは、ある素数 <InlineMath math="p" /> の <InlineMath math="p" /> 自身以外の倍数 <InlineMath math="kp" />（<InlineMath math="k \geq 2" />）である。素数 <InlineMath math="q" /> が <InlineMath math="q = kp" /> と書けたとすると、<InlineMath math="p" /> は <InlineMath math="q" /> の約数で <InlineMath math="1 < p < q" /> となり、<InlineMath math="q" /> が素数であることに反する。よって素数は消されない。</p>
                <p className="mt-2">合成数が消されることを示す。<InlineMath math="c \leq n" /> を合成数とすると、Proposition 3.1-2 より <InlineMath math="c" /> は素因数 <InlineMath math="p \leq \sqrt{c} \leq \sqrt{n}" /> をもつ。<InlineMath math="p < c" /> なので、<InlineMath math="c" /> は <InlineMath math="p" /> 自身でない <InlineMath math="p" /> の倍数であり、<InlineMath math="p" /> の段階で消される。</p>
                <p className="mt-2">最後に、篩で使う「まだ消されていない最小の数」が素数であることは、それより小さい素数の倍数ではないことから、Proposition 3.1-1 により従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この命題により、<InlineMath math="n" /> がかなり大きくても、ごく少数の素数の倍数を消すだけで済むことがわかります。
            </p>

            <ContentBox type="example" title={<span>Example 3.5-2 (<InlineMath math="100" /> 以下の素数)</span>}>
                <p><InlineMath math="n = 100" /> のとき <InlineMath math="\sqrt{100} = 10" /> なので、<InlineMath math="2, 3, 5, 7" /> の倍数を消すだけでよい。<InlineMath math="50" /> 以下の <InlineMath math="15" /> 個に加えて、<InlineMath math="53, 59, 61, 67, 71, 73, 79, 83, 89, 97" /> が残り、<InlineMath math="100" /> 以下の素数は <InlineMath math="25" /> 個である。<InlineMath math="11" /> の倍数 <InlineMath math="22, 33, \ldots, 99" /> はすでに <InlineMath math="2, 3, 5, 7" /> のどれかの倍数として消えている（例えば <InlineMath math="77 = 7 \times 11" />）。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">素数の分布</h2>

            <p>
                素数がどのくらいあるかを数えるための関数を導入します。
            </p>

            <ContentBox type="definition" title="Definition 3.5-2 (素数計数関数)">
                <p>実数 <InlineMath math="x" /> に対し、<InlineMath math="x" /> 以下の素数の個数を <InlineMath math="\pi(x)" /> と書き、<InlineMath math="\pi" /> を<b>素数計数関数（prime-counting function）</b>という。ここでの <InlineMath math="\pi" /> は円周率とは無関係な記号である。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 3.5-3 (素数計数関数の値)">
                <p>Example 3.1-1 と Example 3.5-2 から、<InlineMath math="\pi(10) = 4" />、<InlineMath math="\pi(30) = 10" />、<InlineMath math="\pi(100) = 25" /> である。<InlineMath math="\pi(10)/10 = 0.4" />、<InlineMath math="\pi(30)/30 \approx 0.33" />、<InlineMath math="\pi(100)/100 = 0.25" /> と、素数の割合は少しずつ減っていく。</p>

            </ContentBox>

            <p>
                素数の割合が減っていくことは、素数と素数の間隔が広がっていくことを示唆しています。実際、素数が一つも現れない区間をいくらでも長くとれます。
            </p>

            <ContentBox type="proposition" title="Proposition 3.5-2 (素数の間隔)">
                <p>任意の整数 <InlineMath math="n \geq 2" /> に対し、連続する <InlineMath math="n - 1" /> 個の整数</p>
                <BlockMath math="n! + 2, \ n! + 3, \ \ldots, \ n! + n" />
                <p className="mt-2">はすべて合成数である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="2 \leq k \leq n" /> とする。<InlineMath math="n! = 1 \times 2 \times \cdots \times n" /> は <InlineMath math="k" /> を因数に含むので <InlineMath math="k \mid n!" /> であり、<InlineMath math="k \mid k" /> と Proposition 1.1-2 より <InlineMath math="k \mid (n! + k)" /> である。さらに <InlineMath math="1 < k < n! + k" /> なので、<InlineMath math="k" /> は <InlineMath math="n! + k" /> の <InlineMath math="1" /> でも自分自身でもない約数であり、<InlineMath math="n! + k" /> は合成数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="n = 5" /> の場合を確かめます。
            </p>

            <ContentBox type="example" title="Example 3.5-4 (連続する合成数)">
                <p><InlineMath math="n = 5" /> のとき <InlineMath math="5! = 120" /> なので、<InlineMath math="122, 123, 124, 125" /> の <InlineMath math="4" /> 個がすべて合成数になる。実際 <InlineMath math="122 = 2 \times 61" />、<InlineMath math="123 = 3 \times 41" />、<InlineMath math="124 = 4 \times 31" />、<InlineMath math="125 = 5 \times 25" /> である。なお、<InlineMath math="114" /> から <InlineMath math="126" /> までの <InlineMath math="13" /> 個の連続する整数もすべて合成数であり、Proposition 3.5-2 の区間は最短のものとは限らない。</p>

            </ContentBox>

            <p>
                間隔がいくらでも広がる一方で、素数は全体としては規則的に分布しています。19世紀の終わりに証明された次の定理が、その法則を述べます。<InlineMath math="\log" /> は自然対数（底 <InlineMath math="e" />）を表します。
            </p>

            <ContentBox type="theorem" title="Theorem 3.5-1 (素数定理)">
                <p><InlineMath math="x \to \infty" /> のとき</p>
                <BlockMath math="\frac{\pi(x)}{x / \log x} \to 1" />
                <p className="mt-2">が成り立つ。このことを <InlineMath math="\pi(x) \sim x / \log x" /> と書き、この定理を<b>素数定理（prime number theorem）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>この定理の証明には複素関数論が本質的に必要であり、本講義の範囲を大きく超える。ここでは証明の骨格だけを述べる。</p>
                <p className="mt-2">出発点はオイラーの積公式</p>
                <BlockMath math="\zeta(s) = \sum_{n=1}^{\infty} \frac{1}{n^s} = \prod_{p} \frac{1}{1 - p^{-s}} \quad (s > 1)" />
                <p className="mt-2">であり、これは算術の基本定理（Theorem 3.2-2）を解析的に言い換えたものである。リーマンのゼータ関数 <InlineMath math="\zeta(s)" /> を複素数 <InlineMath math="s" /> の関数として拡張し、その対数微分を通して素数の個数を積分で表す。核心は、<InlineMath math="\zeta(s)" /> が直線 <InlineMath math="\mathrm{Re}\, s = 1" /> 上に零点をもたないことを示す点にある。1896年にアダマールとド・ラ・ヴァレ・プサンがそれぞれ独立にこれを示し、素数定理を証明した。詳細は解析的数論で扱う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                素数定理は極限についての主張なので、収束の様子を数値で確かめておきましょう。
            </p>

            <ContentBox type="example" title="Example 3.5-5 (素数定理の数値的確認)">
                <p><InlineMath math="\pi(1000) = 168" /> であり、<InlineMath math="1000 / \log 1000 \approx 1000 / 6.908 \approx 144.8" /> である。比は <InlineMath math="168 / 144.8 \approx 1.16" /> である。</p>
                <p className="mt-2"><InlineMath math="\pi(10^6) = 78498" /> であり、<InlineMath math="10^6 / \log 10^6 \approx 10^6 / 13.82 \approx 72382" /> である。比は <InlineMath math="78498 / 72382 \approx 1.08" /> である。</p>
                <p className="mt-2">比はゆっくりと <InlineMath math="1" /> に近づいていく。素数定理は、<InlineMath math="x" /> 付近の数が素数である「確率」がおよそ <InlineMath math="1 / \log x" /> であることを意味している。</p>

            </ContentBox>

            <p>
                素数定理には長い前史があり、そして今も続く未解決問題につながっています。
            </p>

            <ContentBox type="remark" title="ガウスの予想とリーマン予想">
                <p>少年時代のガウスは素数表を眺めて、<InlineMath math="x" /> 付近での素数の密度がおよそ <InlineMath math="1 / \log x" /> であることに気づき、<InlineMath math="\pi(x)" /> が対数積分 <InlineMath math="\displaystyle \int_2^x dt / \log t" /> でよく近似されると予想しました。実際、<InlineMath math="x = 10^6" /> でこの積分は約 <InlineMath math="78627" /> となり、<InlineMath math="x / \log x" /> よりはるかに正確です。この近似の誤差がどれほど小さいかという問題は、ゼータ関数の零点の位置についてのリーマン予想と同値であることが知られています。リーマン予想は1859年に提出されて以来、現在も未解決の、数学で最も有名な問題の一つです。</p>

            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「エラトステネスの篩と素数分布」について見てきました。最後に、要点をまとめておきます。次の第4章では「合同式」を学びます。
            </p>

            <ContentBox type="note" title="§3.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>エラトステネスの篩は、<InlineMath math="\sqrt{n}" /> 以下の素数の倍数を消して <InlineMath math="n" /> 以下の素数をすべて求める手順であり、残る数はちょうど素数である（Proposition 3.5-1）。</li>
                    <li><InlineMath math="x" /> 以下の素数の個数を <InlineMath math="\pi(x)" /> と書く。素数の間隔はいくらでも大きくなる（Proposition 3.5-2）。</li>
                    <li><InlineMath math="x \to \infty" /> で <InlineMath math="\pi(x) \sim x / \log x" /> が成り立つ（素数定理、Theorem 3.5-1）。証明には複素関数論が必要である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
