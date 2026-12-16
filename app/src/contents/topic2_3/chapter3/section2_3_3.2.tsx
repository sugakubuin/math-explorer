import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_2_1 } from '../figures/Figures';

export default function Section2_3_3_2() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節で数列全体の極限を考えましたが、現実には全体としては振動していても、「飛び飛びの部分だけを取り出す」と規則的に収束する数列が数多く存在します。例えば <InlineMath math="a_n = (-1)^n" /> は発散しますが、偶数番目だけ <InlineMath math="(a_{2n} = 1)" />、あるいは奇数番目だけ <InlineMath math="(a_{2n-1} = -1)" /> を取り出せば収束します。
                この「取り出された数列」を<strong>部分列（subsequence）</strong>と呼び、完備極限の世界を探求する上で最も重要な道具の一つとなります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">部分列と集積点</h2>

            <p>
                元の数列から順番を崩さずに一部の無限個の項をピックアップしたものが部分列です。
            </p>

            <ContentBox type="definition" title="Definition 3.2-1 (部分列)">
                <p>
                    実数列 <InlineMath math="\{a_n\}" /> と、狭義単調増加する自然数の数列 <InlineMath math="n_1 < n_2 < n_3 < \dots" /> を考える。（すなわち <InlineMath math="n_k \in \mathbb{N}" /> であり、<InlineMath math="k_1 < k_2 \implies n_{k_1} < n_{k_2}" />）
                </p>
                <p className="mt-2">
                    このとき、新しい数列 <InlineMath math="\{a_{n_k}\}_{k=1}^\infty" /> を、元の数列 <InlineMath math="\{a_n\}" /> の<strong>部分列（subsequence）</strong>と呼ぶ。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (部分列の例)">
                <p><InlineMath math="a_n = (-1)^n" /> から偶数番目の項を取り出すと部分列 <InlineMath math="a_{2k} = 1" />（定数列）、奇数番目の項を取り出すと <InlineMath math="a_{2k-1} = -1" /> が得られる。また <InlineMath math="a_n = 1/n" /> から <InlineMath math="n_k = k^2" /> ととると <InlineMath math="a_{n_k} = 1/k^2" /> という部分列が得られる。</p>
            </ContentBox>

            <p>
                部分列の基本的な性質として、全体が収束するときの部分列の振る舞いを確認しておきます。
            </p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (収束列の部分列)">
                <p>数列 <InlineMath math="\{a_n\}" /> が <InlineMath math="\alpha" /> に収束するならば、その任意の部分列 <InlineMath math="\{a_{n_k}\}" /> も <InlineMath math="\alpha" /> に収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n_1 < n_2 < \cdots" /> は自然数の狭義単調増加列であるから <InlineMath math="n_k \ge k" /> である。<InlineMath math="\varepsilon > 0" /> に対して、<InlineMath math="n \ge N" /> ならば <InlineMath math="|a_n - \alpha| < \varepsilon" /> となる <InlineMath math="N" /> をとる。<InlineMath math="k \ge N" /> ならば <InlineMath math="n_k \ge k \ge N" /> であるから <InlineMath math="|a_{n_k} - \alpha| < \varepsilon" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                これに関連して、部分列が向かおうとする「地点」を集積点と呼びます。
            </p>

            <ContentBox type="definition" title="Definition 3.2-2 (集積点)">
                <p>
                    実数 <InlineMath math="c" /> が数列 <InlineMath math="\{a_n\}" /> の<strong>集積点（accumulation point または cluster point）</strong>であるとは、<InlineMath math="c" /> に収束する部分列 <InlineMath math="\{a_{n_k}\}" /> が存在することを言う。
                </p>
                <p className="mt-2">
                    別の等価な表現として：「任意の <InlineMath math="\varepsilon > 0" /> に対して、区間 <InlineMath math="(c - \varepsilon, c + \varepsilon)" /> の中に、数列 <InlineMath math="\{a_n\}" /> の項が<strong>無限個</strong>存在する」。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-2 (集積点の決定)">
                <p><InlineMath math="a_n = \sin(n\pi/2)" /> の値は <InlineMath math="n = 4k, 4k+1, 4k+2, 4k+3" /> に対してそれぞれ <InlineMath math="0, 1, 0, -1" /> である。したがって、<InlineMath math="n = 4k+1" /> の項からなる部分列は定数列 <InlineMath math="1" />、<InlineMath math="n = 4k+3" /> の項は定数列 <InlineMath math="-1" />、<InlineMath math="n = 4k" /> の項は定数列 <InlineMath math="0" /> となり、<InlineMath math="1, -1, 0" /> は集積点である。数列は3つの値しかとらないので、これら以外の点の近くに無限個の項は存在せず、集積点は <InlineMath math="-1, 0, 1" /> のちょうど3つである。</p>
            </ContentBox>

            <Figure label="Figure 3.2-1" caption={<><InlineMath math="a_n=\sin(n\pi/2)" /> は <InlineMath math="1,0,-1,0" /> をくり返す。部分列はそれぞれ定数列 <InlineMath math="1" />、<InlineMath math="0" />、<InlineMath math="-1" /> となり、集積点は3つである。</>}>
                <Fig3_2_1 />
            </Figure>

            <p>
                数列全体が <InlineMath math="\alpha" /> に収束する場合、そのいかなる部分列も同じ <InlineMath math="\alpha" /> に収束するため、集積点は <InlineMath math="\alpha" /> ただ1つとなります。しかし振動する列は複数の集積点を持つ可能性があります（先程の例では <InlineMath math="1" /> と <InlineMath math="-1" />）。
            </p>

            <ContentBox type="proposition" title="Proposition 3.2-2 (有界数列の収束と集積点)">
                <p>有界な実数列 <InlineMath math="\{a_n\}" /> が収束することは、集積点がただ1つであることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>収束するとき、極限値 <InlineMath math="\alpha" /> は集積点であり、Proposition 3.2-1 により任意の部分列は <InlineMath math="\alpha" /> に収束するから、集積点は <InlineMath math="\alpha" /> のみである。</p>
                <p className="mt-2">逆に、集積点がただ1つの <InlineMath math="\alpha" /> であるとして、<InlineMath math="\{a_n\}" /> が <InlineMath math="\alpha" /> に収束しないと仮定する。このとき、ある <InlineMath math="\varepsilon_0 > 0" /> について、<InlineMath math="|a_n - \alpha| \ge \varepsilon_0" /> となる <InlineMath math="n" /> が無限個ある。これらの項からなる部分列は有界であるから、ボルツァーノ＝ワイエルシュトラスの定理（Theorem 2.3-3）により収束する部分列を持ち、その極限 <InlineMath math="\beta" /> は <InlineMath math="|\beta - \alpha| \ge \varepsilon_0" /> をみたす。この <InlineMath math="\beta" /> は元の数列の集積点でもあるので、集積点が <InlineMath math="\alpha" /> のみであることに反する。よって <InlineMath math="a_n \to \alpha" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ボルツァーノ＝ワイエルシュトラスの定理の実解析的証明</h2>

            <p>
                第2章で「完備性の同値命題」の1つとして紹介したこの定理は、実解析において絶大な威力を発揮します。「有界な数列は、どんなに出鱈目に振動していても、必ず最低1つの集積点を持つ（＝収束する部分列を隠し持っている）」という強力な存在定理です。
            </p>


            <p>
                第2章では、ボルツァーノ＝ワイエルシュトラスの定理を区間縮小法から証明しました。ここでは、「単調な部分列は必ず取り出せる」という補題を経由する別の証明を与えます。
            </p>

            <ContentBox type="lemma" title="Lemma 3.2-1 (単調部分列の存在)">
                <p>任意の実数列 <InlineMath math="\{x_n\}" /> は、単調増加または単調減少な部分列を持つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>自然数 <InlineMath math="m" /> が <InlineMath math="x_m > x_n" />（すべての <InlineMath math="n > m" />）をみたすとき、<InlineMath math="m" /> を山頂という。山頂が無限個ある場合、それらを <InlineMath math="m_1 < m_2 < \cdots" /> と並べると <InlineMath math="x_{m_1} > x_{m_2} > \cdots" /> となり、狭義単調減少な部分列が得られる。山頂が有限個の場合、それらすべてより大きい番号 <InlineMath math="n_1" /> をとる。<InlineMath math="n_1" /> は山頂でないので、ある <InlineMath math="n_2 > n_1" /> で <InlineMath math="x_{n_2} \ge x_{n_1}" /> となる。<InlineMath math="n_2" /> も山頂でないので、ある <InlineMath math="n_3 > n_2" /> で <InlineMath math="x_{n_3} \ge x_{n_2}" /> となる。これを続けて、単調増加な部分列 <InlineMath math="x_{n_1} \le x_{n_2} \le \cdots" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この補題を使うと、ボルツァーノ＝ワイエルシュトラスの定理は単調収束定理から直ちに従います。
            </p>
            <ContentBox type="theorem" title="Theorem 3.2-1 (ボルツァーノ＝ワイエルシュトラスの定理)">
                <p>
                    有界な実数列 <InlineMath math="\{x_n\}" /> は、必ず<strong>収束する部分列</strong>を持つ。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>補題（Lemma 3.2-1）により、数列 <InlineMath math="\{x_n\}" /> は単調な部分列 <InlineMath math="\{x_{n_k}\}" /> を持つ。<InlineMath math="\{x_n\}" /> は有界であるから、この部分列も有界である。単調増加ならば上に有界な単調増加列として、単調減少ならば下に有界な単調減少列として、単調収束定理（Theorem 2.3-1、単調減少の場合は <InlineMath math="-x_{n_k}" /> に適用）により収束する。よって収束する部分列が存在する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 3.2-1 を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 3.2-3 (単調部分列の取り出し)">
                <p><InlineMath math="a_n = (-1)^n(1 - 1/n)" /> は有界である。偶数番目の部分列 <InlineMath math="a_{2k} = 1 - 1/(2k)" /> は狭義単調増加で上に有界、奇数番目の部分列 <InlineMath math="a_{2k-1} = -(1 - 1/(2k-1))" /> は狭義単調減少で下に有界であり、それぞれ <InlineMath math="1" />、<InlineMath math="-1" /> に収束する。Lemma 3.2-1 が保証する単調部分列が、具体的に取り出せていることが確認できる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                例に関連して、「部分列と収束の関係」について補足しておきます。
            </p>

            <ContentBox type="remark" title="部分列と収束の関係">
                <p>数列が収束すれば、すべての部分列が同じ極限に収束します。逆に、収束しない有界な数列でも、収束する部分列は必ず存在します（ボルツァーノ＝ワイエルシュトラスの定理）。「収束する部分列を取り出す」手法は、以降の章で最大値の存在や一様連続性などを示すときに繰り返し用いられます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節で扱った「部分列と集積点」の内容を、次にまとめます。続く §3.3 では「コーシー列と完備性」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>部分列</strong>とは、元の列から無限個の項を順番を保って取り出した新しい数列のことである。</li>
                    <li>部分列の極限値となる点を<strong>集積点</strong>と呼ぶ。</li>
                    <li><strong>ボルツァーノ＝ワイエルシュトラスの定理</strong>：有界な数列は、どんなに振動していても必ず収束する部分列（＝集積点）を持つ。これは実数の完備性を象徴する定理である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
