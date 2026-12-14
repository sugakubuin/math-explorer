import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Content4_14_4_5() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節の例を振り返ると、群環や普遍包絡代数は余可換でした。また、群の上の関数がなす代数は可換です。どちらの場合もアンチポードは <InlineMath math="S^2 = \mathrm{id}" /> を満たし、群の理論とよく似たふるまいをします。</p>

            <p className="leading-relaxed">可換でも余可換でもないホップ代数があれば、それは群でも群の関数でもない、新しい対称性を表していることになります。そのようなものが<b>量子群</b>（quantum group）と呼ばれる対象です。この節では、最も小さい例と、最も重要な系列の定義を紹介します。どちらも、生成元と関係式で代数を与え、生成元の上で余積とアンチポードを指定するという同じ方法で構成します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">スウィードラーの4次元ホップ代数</h2>

            <p className="leading-relaxed">まず、4次元の例を作ります。以下、<InlineMath math="K" /> の標数は <InlineMath math="2" /> でないとします。</p>

            <ContentBox type="definition" title="Definition 4.5-1 (スウィードラーのホップ代数)">
                <p><InlineMath math="g^2 = 1" />、<InlineMath math="x^2 = 0" />、<InlineMath math="x g = -g x" /> を満たす <InlineMath math="g, x" /> で生成される代数を <InlineMath math="H_4" /> とし</p>
                <BlockMath math="\begin{aligned} \Delta g &= g \otimes g, \\ \Delta x &= x \otimes 1 + g \otimes x \end{aligned}" />
                <p className="mt-2">と、<InlineMath math="\varepsilon g = 1" />、<InlineMath math="\varepsilon x = 0" /> を定める。これを<b>スウィードラーのホップ代数</b>（Sweedler's Hopf algebra）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-1 (4つの元からなる基底)">
                <p>関係式から、<InlineMath math="H_4" /> は <InlineMath math="1, g, x, gx" /> で張られる。これらが一次独立であることは、2次行列の組 <InlineMath math="g \mapsto (D, -D)" />、<InlineMath math="x \mapsto (N, N)" /> で確かめられる。ここで <InlineMath math="D" /> は対角成分が <InlineMath math="1, -1" /> の対角行列、<InlineMath math="N" /> は <InlineMath math="(1,2)" /> 成分だけが <InlineMath math="1" /> の行列である。この対応は関係式を満たし、4つの元の像は一次独立である。</p>
            </ContentBox>

            <p className="leading-relaxed">基底が分かったので、この代数の構造を調べます。<InlineMath math="g" /> は位数 <InlineMath math="2" /> の群の元のように、<InlineMath math="x" /> は原始元に似た元のようにふるまいます。ただし <InlineMath math="x" /> の余積には <InlineMath math="g" /> が混ざっていて、これが非対称性の原因です。</p>

            <ContentBox type="proposition" title="Proposition 4.5-1 (スウィードラーのホップ代数の性質)">
                <p><InlineMath math="H_4" /> は <InlineMath math="S g = g" />、<InlineMath math="S x = -g x" /> をアンチポードとするホップ代数である。可換でも余可換でもなく、<InlineMath math="S" /> の位数は <InlineMath math="4" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Delta g" /> と <InlineMath math="\Delta x" /> は同じ関係式を満たす。たとえば</p>
                <BlockMath math="(\Delta x)^2 = (xg + gx) \otimes x = 0" />
                <p className="mt-2">である。よって <InlineMath math="\Delta" /> は代数準同型に延長される。余結合法則と余単位の条件は生成元で確かめられる。</p>
                <p className="mt-2"><InlineMath math="S" /> は反対代数への対応としても関係式を保つので、反準同型になる。生成元 <InlineMath math="x" /> では <InlineMath math="S(x) + S(g) x = -gx + gx = 0" />、<InlineMath math="x + g S(x) = x - x = 0" /> である。<InlineMath math="g" /> でも同様なので、補題によりアンチポードになる。</p>
                <p className="mt-2">基底から <InlineMath math="xg \neq gx" /> で非可換、<InlineMath math="\Delta x" /> が非対称なので非余可換である。<InlineMath math="S^2 x = -x" /> より <InlineMath math="S^2 \neq \mathrm{id}" />、<InlineMath math="S^4 = \mathrm{id}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この例では <InlineMath math="S^2 \neq \mathrm{id}" /> です。第4.3節の命題の対偶から、<InlineMath math="H_4" /> は可換でも余可換でもあり得ないことが、ここからも分かります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">量子包絡代数</h2>

            <p className="leading-relaxed">次に、普遍包絡代数 <InlineMath math="U(\mathfrak{sl}_2)" /> を、パラメータ <InlineMath math="q" /> で変形した代数を紹介します。<InlineMath math="h" /> の代わりに、「<InlineMath math="q" /> の <InlineMath math="h" /> 乗」にあたる可逆元 <InlineMath math="k" /> を使います。</p>

            <ContentBox type="definition" title="Definition 4.5-2 (量子包絡代数)">
                <p><InlineMath math="q \in K^{\times}" />、<InlineMath math="q^2 \neq 1" /> とする。<InlineMath math="E, F, k, k^{-1}" /> で生成され、<InlineMath math="k k^{-1} = k^{-1} k = 1" /> と</p>
                <BlockMath math="\begin{aligned} k E k^{-1} &= q^2 E, \\ k F k^{-1} &= q^{-2} F, \\ E F - F E &= \frac{k - k^{-1}}{q - q^{-1}} \end{aligned}" />
                <p className="mt-2">を満たす代数を <InlineMath math="U_q(\mathfrak{sl}_2)" /> という。余積と余単位は</p>
                <BlockMath math="\begin{aligned} \Delta E &= E \otimes k + 1 \otimes E, \\ \Delta F &= F \otimes 1 + k^{-1} \otimes F, \\ \Delta k &= k \otimes k \end{aligned}" />
                <p className="mt-2">と <InlineMath math="\varepsilon E = \varepsilon F = 0" />、<InlineMath math="\varepsilon k = 1" /> で定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-2 (関係式の働き)">
                <p>第1の関係式は <InlineMath math="k E = q^2 E k" /> とも書ける。したがって</p>
                <BlockMath math="k E^n = q^{2n} E^n k" />
                <p className="mt-2">が成り立つ。これは <InlineMath math="\mathfrak{sl}_2" /> で <InlineMath math="h" /> が <InlineMath math="e" /> の固有値を <InlineMath math="2" /> ずつ増やすことに対応する。</p>
            </ContentBox>

            <p className="leading-relaxed">この定義の余積は、<InlineMath math="E" /> と <InlineMath math="F" /> で非対称な形をしています。それでも関係式と両立することが、次の定理の内容です。</p>

            <ContentBox type="theorem" title="Theorem 4.5-1 (量子包絡代数はホップ代数)">
                <p><InlineMath math="U_q(\mathfrak{sl}_2)" /> は、次のアンチポードをもつホップ代数である。</p>
                <BlockMath math="\begin{aligned} S E &= -E k^{-1}, \\ S F &= -k F, \\ S k &= k^{-1} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Delta" /> が第1、第2の関係式を保つことは直接分かる。第3の関係式では</p>
                <BlockMath math="[\Delta E, \Delta F] = [E, F] \otimes k + k^{-1} \otimes [E, F]" />
                <p className="mt-2">となる。交差する項は <InlineMath math="k^{-1} E \otimes F k = E k^{-1} \otimes k F" /> により打ち消し合う。右辺は <InlineMath math="(k \otimes k - k^{-1} \otimes k^{-1})/(q - q^{-1})" /> に等しい。</p>
                <p className="mt-2"><InlineMath math="S" /> については、たとえば <InlineMath math="S F \, S E - S E \, S F = F E - E F" /> となり、第3の関係式の右辺の像 <InlineMath math="(k^{-1} - k)/(q - q^{-1})" /> と一致する。余結合法則、余単位、アンチポードの条件は生成元で確かめられる。たとえば <InlineMath math="S(E) k + E = 0" /> である。あとは補題による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="q" /> を <InlineMath math="1" /> に近づけると、<InlineMath math="k" /> を <InlineMath math="q" /> の <InlineMath math="h" /> 乗とみる解釈のもとで、関係式は <InlineMath math="\mathfrak{sl}_2" /> の関係式 <InlineMath math="[h, e] = 2e" />、<InlineMath math="[h, f] = -2f" />、<InlineMath math="[e, f] = h" /> に近づきます。この意味で <InlineMath math="U_q(\mathfrak{sl}_2)" /> は <InlineMath math="U(\mathfrak{sl}_2)" /> の<b>量子変形</b>（quantum deformation）です。余積の非対称性は、<InlineMath math="q = 1" /> では消えます。</p>

            <p className="leading-relaxed">量子群の表現のテンソル積では、<InlineMath math="V \otimes W" /> と <InlineMath math="W \otimes V" /> が同型になりますが、単なる入れ替えは同型写像ではありません。必要になる写像は、ヤン＝バクスター方程式という関係を満たします。この方程式は組紐の図形的な性質と対応するため、量子群から結び目の不変量が作られます。</p>

            <p className="leading-relaxed">最後に、この章で調べた構造を、本科目全体の中に位置づけて振り返ります。</p>

            <ContentBox type="remark" title="本科目のまとめと展望">
                <p>本科目では、テンソル代数を出発点に、割る関係を変えることで対称代数、外積代数、クリフォード代数、普遍包絡代数を作りました。クリフォード代数からはスピン群が生まれ、テンソル代数の商の多くはホップ代数の構造をもちました。いずれも、普遍性を使って写像を作るという同じ方法で扱えます。表現論やリー環論に進むと、これらの代数の加群を詳しく調べることになります。</p>
            </ContentBox>

            <p className="leading-relaxed">量子群の理論は現在も発展している分野です。ここで見た2つの例は、その入口にあたります。</p>

            <ContentBox type="note" title="§4.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>可換でも余可換でもないホップ代数は、群では表せない対称性を与える。</li>
                    <li><InlineMath math="H_4" /> は4次元で、アンチポードの位数は <InlineMath math="4" /> である。</li>
                    <li><InlineMath math="U_q(\mathfrak{sl}_2)" /> は <InlineMath math="U(\mathfrak{sl}_2)" /> の量子変形である。</li>
                    <li>量子群の表現は、ヤン＝バクスター方程式と結び目の理論につながる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
