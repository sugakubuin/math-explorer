import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LinearCodeDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第 1 章では、符号を、語の集合として、ただの集合論的な対象として扱いました。このままでは、符号語の個数が増えると、最小距離を求めるにも、復号するにも、すべての符号語を調べるほかありません。符号に代数的な構造を入れて、計算を楽にしたい、というのが、この章の動機です。</p>

            <p className="leading-relaxed">最も基本的な構造は、線形空間です。アルファベットを有限体 <InlineMath math="\mathbb{F}_q" /> とし、長さ <InlineMath math="n" /> の語を、<InlineMath math="\mathbb{F}_q" /> 上のベクトル <InlineMath math="\mathbb{F}_q^n" /> の元とみなします。有限体は、体論で学んだように、<InlineMath math="q" /> が素数の冪のとき、<InlineMath math="q" /> 個の元をもつ体として存在します。符号が、このベクトル空間の部分空間であるとき、線形符号とよびます。この節では、線形符号を定め、最小距離が、零でない符号語の最小重みに等しいことを示します。これは、距離を調べる問題を、重みを調べる問題に変える、重要な性質です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">線形符号</h2>

            <p className="leading-relaxed">部分空間とは、和とスカラー倍で閉じた部分集合です。符号語どうしの和や定数倍も、また符号語になる、という条件です。この条件があると、符号語を、少数の基底の一次結合で、すべて書き表せます。</p>

            <ContentBox type="definition" title="Definition 2.1-1 (線形符号)">
                <p>有限体 <InlineMath math="\mathbb{F}_q" /> 上のベクトル空間 <InlineMath math="\mathbb{F}_q^n" /> の <InlineMath math="k" /> 次元部分空間 <InlineMath math="C" /> を、<b>線形符号（linear code）</b>といい、<b><InlineMath math="[n, k]_q" /> 符号</b>とよぶ。最小距離が <InlineMath math="d" /> のとき、<InlineMath math="[n, k, d]_q" /> 符号という。<InlineMath math="k" /> を符号の<b>次元（dimension）</b>、<InlineMath math="n - k" /> を<b>余次元（redundancy）</b>とよぶ。<InlineMath math="C" /> の符号語の個数は <InlineMath math="q^k" /> で、符号化率は <InlineMath math="R = k / n" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (線形符号の例)">
                <p>(1) 3 回繰り返し符号 <InlineMath math="\{000, 111\}" /> は、<InlineMath math="\mathbb{F}_2^3" /> のベクトル <InlineMath math="111" /> が生成する 1 次元部分空間で、<InlineMath math="[3, 1, 3]" /> 線形符号である。</p>
                <p className="mt-2">(2) 長さ 3 の偶数重み符号 <InlineMath math="\{000, 011, 101, 110\}" /> は、成分の和が <InlineMath math="0" /> という 1 次方程式の解空間なので、2 次元部分空間であり、<InlineMath math="[3, 2, 2]" /> 線形符号である。</p>
                <p className="mt-2">(3) Example 1.2-4 の符号 <InlineMath math="\{00000, 11100, 00111, 11011\}" /> は、<InlineMath math="11100 + 00111 = 11011" /> なので、和で閉じており、2 次元部分空間である。<InlineMath math="[5, 2, 3]" /> 線形符号である。</p>
            </ContentBox>

            <p className="leading-relaxed">2 元の符号（<InlineMath math="q = 2" />）では、スカラーが <InlineMath math="0" /> と <InlineMath math="1" /> しかないので、線形性の条件が、和で閉じていることだけに簡単になります。符号語の個数が、2 の冪になることも、ここからわかります。</p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (2 元線形符号の特徴づけ)">
                <p><InlineMath math="C \subseteq \mathbb{F}_2^n" /> が空でないとき、<InlineMath math="C" /> が線形符号であることは、任意の <InlineMath math="x, y \in C" /> について <InlineMath math="x + y \in C" /> が成り立つことと同値である。このとき、<InlineMath math="C" /> の符号語の個数は <InlineMath math="2^k" /> である（<InlineMath math="k = \dim C" />）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>線形符号が和で閉じていることは、部分空間の定義から明らかである。逆に、<InlineMath math="C" /> が和で閉じているとする。<InlineMath math="x \in C" /> をとると <InlineMath math="0 = x + x \in C" /> であり、スカラー倍は <InlineMath math="0 \cdot x = 0 \in C" /> と <InlineMath math="1 \cdot x = x \in C" /> しかないので、<InlineMath math="C" /> はスカラー倍でも閉じている。したがって部分空間である。</p>
                <p className="mt-2"><InlineMath math="C" /> の次元を <InlineMath math="k" />、基底を <InlineMath math="b_1, \ldots, b_k" /> とすると、<InlineMath math="C" /> の各元は、一次結合 <InlineMath math="a_1 b_1 + \cdots + a_k b_k" />（<InlineMath math="a_i \in \{0, 1\}" />）としてただ 1 通りに書けるので、元の個数は <InlineMath math="2^k" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">和で閉じていない符号が、線形でない例も見ておきましょう。</p>

            <ContentBox type="example" title="Example 2.1-2 (線形でない符号)">
                <p><InlineMath math="C = \{000, 011, 101\}" /> は、<InlineMath math="011 + 101 = 110" /> が <InlineMath math="C" /> に入らないので、和で閉じておらず、線形符号ではない。実際、符号語の個数が 3 で、2 の冪でもない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最小距離と最小重み</h2>

            <p className="leading-relaxed">一般の符号の最小距離は、符号語のすべての対を調べないと求まりません。<InlineMath math="M" /> 個の符号語なら、約 <InlineMath math="M^2 / 2" /> 個の対があります。線形符号では、この計算が、符号語の個数 <InlineMath math="M" /> 回の重みの計算に減ります。</p>

            <ContentBox type="theorem" title="Theorem 2.1-1 (最小距離と最小重み)">
                <p>線形符号 <InlineMath math="C" /> の最小距離は、零でない符号語のハミング重みの最小値に等しい。</p>
                <BlockMath math="d(C) = \min \{ \mathrm{wt}(c) : c \in C,\ c \ne 0 \}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>任意の語 <InlineMath math="x, y" /> について、<InlineMath math="d(x, y) = \mathrm{wt}(x - y)" /> である（異なる位置は、差が零でない位置）。<InlineMath math="C" /> が線形なので、<InlineMath math="x, y \in C" /> ならば <InlineMath math="x - y \in C" /> であり、<InlineMath math="x \ne y" /> のとき <InlineMath math="x - y \ne 0" /> である。したがって、異なる 2 つの符号語の距離の集合は、零でない符号語の重みの集合に含まれる。逆に、零でない符号語 <InlineMath math="c" /> について、<InlineMath math="\mathrm{wt}(c) = d(c, 0)" /> で、<InlineMath math="0 \in C" /> なので、これも距離の集合に含まれる。2 つの集合が一致するので、最小値も一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">第 1 章で距離を 1 つずつ計算した符号を、重みで調べ直してみましょう。</p>

            <ContentBox type="example" title="Example 2.1-3 (最小重みの計算)">
                <p>Example 1.2-4 の符号 <InlineMath math="\{00000, 11100, 00111, 11011\}" /> の、零でない符号語の重みは、<InlineMath math="3, 3, 4" /> である。最小重みは <InlineMath math="3" /> で、Example 1.2-4 で 6 個の対の距離から求めた最小距離 <InlineMath math="3" /> と一致する。調べる語が 6 組から 3 語に減っている。</p>
            </ContentBox>

            <p className="leading-relaxed">さらに、線形符号では、どの符号語から見ても、他の符号語がどう分布しているかが、同じになります。したがって、1 つの符号語（たとえば零語）から見た距離の分布を調べれば足ります。</p>

            <ContentBox type="proposition" title="Proposition 2.1-2 (距離の分布の一様性)">
                <p>線形符号 <InlineMath math="C" /> の任意の符号語 <InlineMath math="c" /> について、<InlineMath math="c" /> と <InlineMath math="C" /> の各符号語との距離を並べた多重集合は、<InlineMath math="c" /> によらず、零でない符号語の重みと零語（重み 0）を並べた多重集合に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>写像 <InlineMath math="y \mapsto y - c" /> は、<InlineMath math="C" /> から <InlineMath math="C" /> への全単射である（逆写像は <InlineMath math="z \mapsto z + c" />）。そして <InlineMath math="d(c, y) = \mathrm{wt}(y - c)" /> である。したがって、<InlineMath math="y" /> が <InlineMath math="C" /> を動くとき、距離 <InlineMath math="d(c, y)" /> の多重集合は、<InlineMath math="z = y - c" /> が <InlineMath math="C" /> を動くときの重み <InlineMath math="\mathrm{wt}(z)" /> の多重集合に等しい。これは <InlineMath math="c" /> によらない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">長さ 4 の偶数重み符号で、この一様性を確かめてみましょう。</p>

            <ContentBox type="example" title="Example 2.1-4 (偶数重み符号の距離の分布)">
                <p>長さ 4 の偶数重み符号は 8 個の符号語をもち、重みは、重み 0 が 1 個、重み 2 が <InlineMath math="\binom{4}{2} = 6" /> 個、重み 4 が 1 個である。したがって、どの符号語から見ても、距離 0 が 1 個（自分自身）、距離 2 が 6 個、距離 4 が 1 個である。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="非線形符号と線形符号">
                <p>線形でない符号にも、同じパラメータの線形符号より、符号語が多いものがあります。たとえば、ノルドストロム＝ロビンソン符号は、長さ 16、最小距離 6 で、符号語が <InlineMath math="2^8 = 256" /> 個あります。長さ 16、最小距離 6 の 2 元線形符号は、符号語が最大でも <InlineMath math="2^7 = 128" /> 個であることが知られています。ただし、非線形符号は、符号化も復号も表を引くほかなく、実用上の扱いにくさが大きいので、この科目では、線形符号に絞って調べます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、線形符号を定め、最小距離を最小重みで求められること、距離の分布が、どの符号語から見ても同じであることを示しました。次の節では、符号語を、少数の基底ベクトルの一次結合として表す、生成行列を調べます。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>線形符号は <InlineMath math="\mathbb{F}_q^n" /> の部分空間で、<InlineMath math="[n, k, d]_q" /> と書く（Definition 2.1-1）。</li>
                    <li>2 元では、和で閉じていることが線形性と同値で、符号語の個数は <InlineMath math="2^k" /> である（Proposition 2.1-1）。</li>
                    <li>最小距離は、零でない符号語の最小重みに等しい（Theorem 2.1-1）。</li>
                    <li>どの符号語から見ても、他の符号語との距離の分布は同じである（Proposition 2.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
