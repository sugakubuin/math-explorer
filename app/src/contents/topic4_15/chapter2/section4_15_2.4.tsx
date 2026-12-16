import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Content4_15_2_4() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ここまでの定理は、線形代数だけで証明できました。指標の値をもう一歩深く調べると、整数論的な性質が現れます。指標の値は、有理数のように分数が自由にできる数ではなく、整数に似た数です。この性質から、既約表現の次数は群の位数の約数である、という強い制約が導かれます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">代数的整数</h2>

            <p className="leading-relaxed">指標の値は 1 の冪根の和です。これらは一般には有理数ではありませんが、整数を係数とする方程式の根になっています。</p>

            <ContentBox type="definition" title="Definition 2.4-1 (代数的整数)">
                <p>複素数 <InlineMath math="\alpha" /> が、最高次の係数が <InlineMath math="1" /> の整数係数多項式の根であるとき、<InlineMath math="\alpha" /> を<b>代数的整数</b>（algebraic integer）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-1 (代数的整数の例と反例)">
                <p><InlineMath math="\sqrt{2}" /> は <InlineMath math="x^2 - 2" /> の根、<InlineMath math="\omega = e^{2\pi i/3}" /> は <InlineMath math="x^2 + x + 1" /> の根だから、代数的整数である。1 の冪根は <InlineMath math="x^n - 1" /> の根だから代数的整数である。一方 <InlineMath math="1/2" /> は、後で示すように代数的整数ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">代数的整数どうしの和や積が、また代数的整数になることは、定義からはすぐに分かりません。そこで、線形代数で扱いやすい特徴づけを用意します。</p>

            <ContentBox type="proposition" title="Proposition 2.4-1 (代数的整数の特徴づけと演算)">
                <p>(1) <InlineMath math="\alpha" /> が代数的整数であることは、<InlineMath math="0" /> でない有限生成な加法部分群 <InlineMath math="M \subset \mathbb{C}" /> で <InlineMath math="\alpha M \subset M" /> を満たすものが存在することと同値である。</p>
                <p className="mt-2">(2) 代数的整数の和、差、積は代数的整数である。</p>
                <p className="mt-2">(3) 有理数である代数的整数は、整数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\alpha^n + a_{n-1} \alpha^{n-1} + \cdots + a_0 = 0" /> ならば、<InlineMath math="1, \alpha, \ldots, \alpha^{n-1}" /> が生成する加法群は <InlineMath math="\alpha" /> 倍で保たれる。逆に <InlineMath math="M" /> の生成元を <InlineMath math="m_1, \ldots, m_k" /> とし、整数 <InlineMath math="a_{jl}" /> により</p>
                <BlockMath math="\alpha m_j = \sum_{l} a_{jl} m_l" />
                <p className="mt-2">と書く。<InlineMath math="(m_1, \ldots, m_k)" /> は <InlineMath math="0" /> でないので、<InlineMath math="\alpha" /> は整数行列 <InlineMath math="(a_{jl})" /> の固有値である。固有多項式は最高次の係数が <InlineMath math="1" /> の整数係数多項式である。</p>
                <p className="mt-2">(2) <InlineMath math="\alpha, \beta" /> に対する加法群を <InlineMath math="M, N" /> とする。積 <InlineMath math="m n" />（<InlineMath math="m \in M" />、<InlineMath math="n \in N" />）で生成される加法群は有限生成で、<InlineMath math="\alpha \pm \beta" /> 倍と <InlineMath math="\alpha \beta" /> 倍で保たれる。</p>
                <p className="mt-2">(3) 有理根定理（3-9 環論 の Proposition 8.2-1）により、最高次の係数が <InlineMath math="1" /> の整数係数多項式の有理数の根は整数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">(1) の特徴づけのおかげで、和や積が満たす方程式を具体的に作らなくても、代数的整数であることが分かりました。方程式を具体的に求められる場合を、1つ挙げておきます。</p>

            <ContentBox type="example" title="Example 2.4-2 (和の最小多項式)">
                <p><InlineMath math="\alpha = \sqrt{2} + \sqrt{3}" /> は <InlineMath math="\alpha^2 = 5 + 2\sqrt{6}" /> を満たすから、<InlineMath math="(\alpha^2 - 5)^2 = 24" />、すなわち</p>
                <BlockMath math="\alpha^4 - 10 \alpha^2 + 1 = 0" />
                <p className="mt-2">である。</p>
            </ContentBox>

            <p className="leading-relaxed">指標の値は 1 の冪根の和なので、この命題から直ちに次が得られます。</p>

            <ContentBox type="proposition" title="Proposition 2.4-2 (指標の値の整数性)">
                <p>指標 <InlineMath math="\chi" /> のすべての値 <InlineMath math="\chi(g)" /> は代数的整数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\chi(g)" /> は <InlineMath math="\rho(g)" /> の固有値の和であり、固有値は 1 の冪根である。冪根は代数的整数で、代数的整数は和で閉じている。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この性質は、指標表を作るときの検算にも使えます。計算の途中で、整数でない有理数が指標の値として現れたら、どこかに誤りがあります。</p>

            <ContentBox type="example" title="Example 2.4-3 (有理数の指標値)">
                <p>指標の値が有理数ならば、命題により整数である。たとえば <InlineMath math="S_4" /> の指標表の成分はすべて整数であった。また <InlineMath math="\chi(g) = 3/2" /> となることはありえない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">指標の値と既約表現の次数</h2>

            <p className="leading-relaxed">次に、群環の中心の元が既約表現でどう働くかを調べます。中心の元は絡作用素なので、シューアの補題によりスカラー倍になります。このスカラーが代数的整数になることが、決定的な事実です。</p>

            <ContentBox type="lemma" title="Lemma 2.4-1 (類和のスカラー)">
                <p><InlineMath math="\chi" /> を次数 <InlineMath math="d" /> の既約指標、<InlineMath math="C" /> を共役類、<InlineMath math="g \in C" /> とする。このとき</p>
                <BlockMath math="\lambda_C = \frac{|C| \, \chi(g)}{d}" />
                <p className="mt-2">は代数的整数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>類和 <InlineMath math="z_C" /> は中心に属するので、既約表現 <InlineMath math="V" /> にスカラー <InlineMath math="\lambda" /> 倍として働く。トレースをとると <InlineMath math="d \lambda = |C| \chi(g)" /> だから <InlineMath math="\lambda = \lambda_C" /> である。</p>
                <p className="mt-2">類和の積は、また中心の元であり、群の元の積を数えたものだから、非負の整数 <InlineMath math="n_E" /> を使って</p>
                <BlockMath math="z_C \, z_D = \sum_{E} n_E \, z_E" />
                <p className="mt-2">と書ける。両辺を <InlineMath math="V" /> に作用させると <InlineMath math="\displaystyle \lambda_C \lambda_D = \sum_E n_E \lambda_E" /> となる。よってすべての <InlineMath math="\lambda_E" /> が生成する加法群は <InlineMath math="\lambda_C" /> 倍で保たれる。単位元の類のスカラーは <InlineMath math="1" /> だから、この群は <InlineMath math="0" /> でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">指標の値そのものだけでなく、類の大きさを掛けて次数で割った数まで代数的整数になる、というのは強い主張です。値を確かめます。</p>

            <ContentBox type="example" title="Example 2.4-4 (4次対称群での確認)">
                <p><InlineMath math="S_4" /> の 3 次の指標 <InlineMath math="(3,1,-1,0,-1)" /> と互換の類（6個）では、<InlineMath math="\lambda_C = 6 \cdot 1 / 3 = 2" /> であり、整数である。3次巡回置換の類では <InlineMath math="8 \cdot 0 / 3 = 0" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">このスカラーと第一直交関係を組み合わせると、次数の整除性が得られます。</p>

            <ContentBox type="theorem" title="Theorem 2.4-1 (次数は位数を割る)">
                <p><InlineMath math="G" /> の既約表現の次数は、<InlineMath math="|G|" /> を割る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\chi" /> を次数 <InlineMath math="d" /> の既約指標とする。<InlineMath math="\langle \chi, \chi \rangle = 1" /> を類ごとにまとめると</p>
                <BlockMath math="\frac{|G|}{d} = \sum_{C} \lambda_C \, \overline{\chi(g_C)}" />
                <p className="mt-2">となる。右辺は代数的整数の和と積だから代数的整数であり（複素共役 <InlineMath math="\overline{\chi(g_C)} = \chi(g_C^{-1})" /> も指標の値である）、左辺は有理数である。Proposition 2.4-1 (3) により <InlineMath math="|G|/d" /> は整数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次数の2乗の和が位数になることと合わせると、次数の可能性は大きく絞られます。群の位数の情報だけから、群の構造が決まる例を見ます。</p>

            <ContentBox type="example" title="Example 2.4-5 (位数が素数の2乗の群)">
                <p><InlineMath math="|G| = p^2" /> とする。次数は <InlineMath math="1, p, p^2" /> のいずれかで、2乗の和が <InlineMath math="p^2" /> になる。自明表現があるので、次数 <InlineMath math="p" /> 以上のものは現れない。よってすべて 1 次であり、群環が可換になるので <InlineMath math="G" /> は可換である。</p>
            </ContentBox>

            <p className="leading-relaxed">次数の整除性は、指標表を作るときの強い手がかりにもなります。後の章では、この章の整数性を使って、群そのものの構造に関するバーンサイドの定理を証明します。</p>

            <ContentBox type="remark" title="より強い整除性">
                <p>次数は、実際には中心 <InlineMath math="Z(G)" /> の指数 <InlineMath math="[G : Z(G)]" /> も割ります。また、可換な正規部分群 <InlineMath math="A" /> があれば、次数は <InlineMath math="[G : A]" /> を割ります（伊藤の定理）。後者の事実の弱い形、次数が <InlineMath math="[G : A]" /> 以下であることは、誘導表現を使って簡単に示せます。</p>
            </ContentBox>

            <p className="leading-relaxed">線形代数と整数の性質を組み合わせたこの議論は、有限群の表現論の特徴の1つです。無限群の表現には、次数が位数を割るというような制約はありません。</p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>代数的整数の和と積は代数的整数であり、有理数ならば整数である。</li>
                    <li>指標の値は代数的整数である。</li>
                    <li><InlineMath math="|C| \chi(g) / \chi(e)" /> は代数的整数である（Lemma 2.4-1）。</li>
                    <li>既約表現の次数は、群の位数を割る（Theorem 2.4-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
