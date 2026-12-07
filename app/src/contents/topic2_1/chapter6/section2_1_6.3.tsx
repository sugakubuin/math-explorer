import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SimultaneousDiagonalization() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">1つの行列を対角化する条件を学びました。本節では、2つ以上の行列を<b>同じ</b>基底で対角化できるのはいつかを考えます。答えは、行列が可換であることです。以下、成分は複素数とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">可換な行列と固有空間</h2>
            <p className="leading-relaxed">2つの行列が同じ正則行列 <InlineMath math="P" /> で対角化できれば、対角行列どうしは可換なので、もとの行列も可換です。逆を調べるには、可換性が固有空間にどう影響するかを見ます。</p>

            <ContentBox type="definition" title="Definition 6.3-1 (同時対角化)">
                <p><InlineMath math="n" /> 次行列の族 <InlineMath math="A_1, \ldots, A_m" /> に対し、ある正則行列 <InlineMath math="P" /> があって、すべての <InlineMath math="P^{-1} A_k P" /> が対角行列になるとき、この族は<b>同時対角化可能（simultaneously diagonalizable）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-1 (同時対角化できる組)">
                <p><InlineMath math="A" /> の成分を <InlineMath math="a_{11} = a_{22} = 2" />、<InlineMath math="a_{12} = a_{21} = 1" />、<InlineMath math="B" /> を <InlineMath math="0" /> と <InlineMath math="1" /> を入れ替える置換行列とする。<InlineMath math="A = 2I + B" /> である。<InlineMath math="\mathbf{u} = (1, 1)" />、<InlineMath math="\mathbf{v} = (1, -1)" /> は <InlineMath math="B" /> の固有値 <InlineMath math="1, -1" /> の固有ベクトルで、<InlineMath math="A" /> の固有値 <InlineMath math="3, 1" /> の固有ベクトルでもある。</p>
            </ContentBox>
            <p className="leading-relaxed">可換な行列は、互いの固有空間を保ちます。</p>

            <ContentBox type="lemma" title="Lemma 6.3-1 (固有空間の不変性)">
                <p><InlineMath math="AB = BA" /> ならば、<InlineMath math="A" /> の固有空間 <InlineMath math="V_{\lambda}" /> は <InlineMath math="B" /> で不変である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathbf{x} \in V_{\lambda}" /> とする。<InlineMath math="A (B \mathbf{x}) = B (A \mathbf{x}) = \lambda (B \mathbf{x})" /> なので <InlineMath math="B \mathbf{x} \in V_{\lambda}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この補題から、可換な行列には共通の固有ベクトルがあることがわかります。<InlineMath math="V_{\lambda}" /> に制限した <InlineMath math="B" /> も、複素数の範囲で固有ベクトルをもつからです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">同時対角化の判定</h2>
            <p className="leading-relaxed">対角化可能な行列を不変部分空間に制限しても、対角化可能であることが必要になります。</p>

            <ContentBox type="lemma" title="Lemma 6.3-2 (不変部分空間への制限)">
                <p>線形変換 <InlineMath math="f" /> が対角化可能で、<InlineMath math="W" /> が <InlineMath math="f" /> で不変ならば、<InlineMath math="f" /> の <InlineMath math="W" /> への制限も対角化可能である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="w \in W" /> を固有ベクトルの和 <InlineMath math="w = x_1 + \cdots + x_r" />（固有値 <InlineMath math="\mu_1, \ldots, \mu_r" /> は相異なる）と書く。すべての <InlineMath math="x_i" /> が <InlineMath math="W" /> に入ることを示せばよい。多項式 <InlineMath math="\displaystyle p_i(t) = \prod_{j \neq i} (t - \mu_j) / (\mu_i - \mu_j)" /> をとると <InlineMath math="p_i(f) w = x_i" /> である。<InlineMath math="W" /> は <InlineMath math="f" /> で不変なので <InlineMath math="p_i(f) w \in W" /> となる。よって <InlineMath math="W" /> は固有ベクトルで生成される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">これで主定理が示せます。</p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (同時対角化の判定)">
                <p><InlineMath math="A, B" /> がそれぞれ対角化可能であるとする。<InlineMath math="A" /> と <InlineMath math="B" /> が同時対角化可能であるための必要十分条件は、次が成り立つことである。</p>
                <BlockMath math="AB = BA" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性は対角行列の可換性から従う。十分性を示す。<InlineMath math="\mathbb{C}^n" /> は <InlineMath math="A" /> の固有空間の直和 <InlineMath math="V_{\lambda_1} \oplus \cdots \oplus V_{\lambda_s}" /> である。Lemma 6.3-1 より各 <InlineMath math="V_{\lambda}" /> は <InlineMath math="B" /> で不変であり、Lemma 6.3-2 より <InlineMath math="B" /> の制限は対角化可能である。そこで各 <InlineMath math="V_{\lambda}" /> に <InlineMath math="B" /> の固有ベクトルからなる基底をとる。この基底の元は <InlineMath math="A" /> の固有ベクトルでもある。全部を合わせると、<InlineMath math="A, B" /> の共通の固有ベクトルからなる基底になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">可換でも、対角化可能でない行列は同時対角化できません。逆に、対角化可能でも可換でなければ不可能です。</p>

            <ContentBox type="example" title="Example 6.3-2 (固有値が重複する場合)">
                <p><InlineMath math="A = \mathrm{diag}(1, 1, 2)" /> と、左上の2次ブロックが <InlineMath math="0, 1" /> の置換行列で右下が <InlineMath math="3" /> の行列 <InlineMath math="B" /> を考える。<InlineMath math="AB = BA" /> である。<InlineMath math="A" /> の固有空間 <InlineMath math="V_1" /> では、標準基底は <InlineMath math="B" /> の固有ベクトルではない。<InlineMath math="\mathbf{e}_1 + \mathbf{e}_2" />、<InlineMath math="\mathbf{e}_1 - \mathbf{e}_2" />、<InlineMath math="\mathbf{e}_3" /> に取り替えると、両方が対角化される。</p>
            </ContentBox>
            <p className="leading-relaxed">固有値が重複するときは、固有空間の中で基底を選び直す必要がある、ということです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正規行列の同時ユニタリ対角化と応用</h2>
            <p className="leading-relaxed">2つより多い行列でも、同じ方法が使えます。</p>

            <ContentBox type="proposition" title="Proposition 6.3-1 (可換な族)">
                <p>対角化可能な行列の族 <InlineMath math="A_1, \ldots, A_m" /> が互いに可換ならば、同時対角化可能である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>次元 <InlineMath math="n" /> についての帰納法で示す。すべての <InlineMath math="A_k" /> がスカラー行列ならば明らかに成り立つ。そうでなければ、スカラー行列でない <InlineMath math="A_1" /> をとる。その固有空間は次元が <InlineMath math="n" /> より小さく、Lemma 6.3-1 と Lemma 6.3-2 により、各固有空間への制限は可換で対角化可能な族になる。帰納法の仮定で固有空間ごとに共通の固有ベクトルの基底をとり、合わせればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">エルミート行列や実対称行列の場合は、固有空間が直交するので、基底を正規直交にとれます。</p>

            <ContentBox type="remark" title="量子力学の同時観測">
                <p>量子力学では、観測量はエルミート作用素で表されます。2つの観測量が可換ならば、共通の固有状態の基底があり、両方の値を同時に確定できます。可換でない場合の限界を表すのが不確定性原理です。表現論で、可換群の表現が1次元表現に分解することも、同じ原理に基づきます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>可換な行列は、互いの固有空間を保つ。</li>
                    <li>対角化可能な2つの行列は、可換なとき、かつそのときに限り同時対角化できる。</li>
                    <li>この結果は、互いに可換な行列の族にも成り立つ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
