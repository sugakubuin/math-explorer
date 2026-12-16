import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MeasureCompletion() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ルベーグ測度は完備でした（Proposition 1.4-3）。一方、Example 1.4-6 のように完備でない測度空間もあります。この節では、どんな測度空間も、零集合の部分集合を可測集合として付け加えることで完備にできることを示します。さらに、ボレル集合族上のルベーグ測度を完備にすると、ちょうど <InlineMath math="(\mathbb{R}, \mathcal{L}, \lambda)" /> が得られることを見ます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">完備化の構成</h2>

            <p className="leading-relaxed">
                零集合の部分集合は「測度 <InlineMath math="0" /> であってほしい」集合です。そこで、可測集合にそのような集合を付け加えた集合全体を考えます。この節を通じて、<InlineMath math="N" /> が<b>零集合に含まれる</b>とは、<InlineMath math="N \subset Z" />、<InlineMath math="\mu(Z) = 0" /> をみたす <InlineMath math="Z \in \mathcal{A}" /> が存在することをいいます。
            </p>

            <ContentBox type="theorem" title="Theorem 1.6-1 (完備化定理)">
                <p><InlineMath math="(X, \mathcal{A}, \mu)" /> を測度空間とし、</p>
                <BlockMath math="\overline{\mathcal{A}} = \{A \cup N \mid A \in \mathcal{A},\ N \text{ は零集合に含まれる}\}" />
                <p>とおく。このとき次が成り立つ。</p>
                <p>(1) <InlineMath math="\overline{\mathcal{A}}" /> は <InlineMath math="\mathcal{A}" /> を含む <InlineMath math="\sigma" />-加法族である。</p>
                <p>(2) <InlineMath math="\overline{\mu}(A \cup N) = \mu(A)" /> は表し方によらずに定まり、<InlineMath math="\overline{\mu}" /> は <InlineMath math="\overline{\mathcal{A}}" /> 上の完備な測度で、<InlineMath math="\mu" /> の拡張である。</p>
                <p>(3) <InlineMath math="\overline{\mathcal{A}}" /> 上の測度で <InlineMath math="\mu" /> の拡張になっているものは、<InlineMath math="\overline{\mu}" /> だけである。</p>
                <p><InlineMath math="(X, \overline{\mathcal{A}}, \overline{\mu})" /> を <InlineMath math="(X, \mathcal{A}, \mu)" /> の<b>完備化（completion）</b>という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="A \in \mathcal{A}" /> は <InlineMath math="A = A \cup \emptyset" /> と書けるので <InlineMath math="\mathcal{A} \subset \overline{\mathcal{A}}" /> であり、特に <InlineMath math="X \in \overline{\mathcal{A}}" /> である。</p>
                <p>可算和：<InlineMath math="N_n \subset Z_n" />、<InlineMath math="\mu(Z_n) = 0" /> とすると、</p>
                <BlockMath math="\bigcup_n (A_n \cup N_n) = \Bigl(\bigcup_n A_n\Bigr) \cup \Bigl(\bigcup_n N_n\Bigr)" />
                <p>であり、<InlineMath math="\bigcup N_n \subset \bigcup Z_n" />、<InlineMath math="\mu(\bigcup Z_n) \le \sum \mu(Z_n) = 0" /> なので、これは <InlineMath math="\overline{\mathcal{A}}" /> に属する。</p>
                <p>補集合：<InlineMath math="N \subset Z" />、<InlineMath math="\mu(Z) = 0" /> とすると、</p>
                <BlockMath math="(A \cup N)^c = (A^c \cap Z^c) \cup (A^c \cap Z \cap N^c)" />
                <p>である。第1項は <InlineMath math="\mathcal{A}" /> に属し、第2項は <InlineMath math="Z" /> に含まれるので、<InlineMath math="(A \cup N)^c \in \overline{\mathcal{A}}" /> である。</p>
                <p>(2) <b>表し方によらないこと</b>：<InlineMath math="A_1 \cup N_1 = A_2 \cup N_2" />、<InlineMath math="N_i \subset Z_i" />、<InlineMath math="\mu(Z_i) = 0" /> とする。<InlineMath math="A_1 \subset A_2 \cup Z_2" /> なので <InlineMath math="\mu(A_1) \le \mu(A_2) + \mu(Z_2) = \mu(A_2)" /> であり、対称に <InlineMath math="\mu(A_2) \le \mu(A_1)" /> である。</p>
                <p><b>可算加法性</b>：<InlineMath math="A_n \cup N_n" /> が互いに素ならば <InlineMath math="A_n" /> も互いに素なので、</p>
                <BlockMath math="\overline{\mu}\Bigl(\bigcup_n (A_n \cup N_n)\Bigr) = \mu\Bigl(\bigcup_n A_n\Bigr) = \sum_n \mu(A_n)" />
                <p>である。また <InlineMath math="\overline{\mu}(\emptyset) = \mu(\emptyset) = 0" />、<InlineMath math="A \in \mathcal{A}" /> について <InlineMath math="\overline{\mu}(A) = \mu(A)" /> である。</p>
                <p><b>完備性</b>：<InlineMath math="\overline{\mu}(A \cup N) = 0" />、<InlineMath math="N \subset Z" /> とし、<InlineMath math="E \subset A \cup N" /> とする。<InlineMath math="E \subset A \cup Z" /> で <InlineMath math="\mu(A \cup Z) \le \mu(A) + \mu(Z) = 0" /> なので、<InlineMath math="E = \emptyset \cup E \in \overline{\mathcal{A}}" /> である。</p>
                <p>(3) <InlineMath math="\nu" /> を <InlineMath math="\overline{\mathcal{A}}" /> 上の測度で <InlineMath math="\mu" /> の拡張とする。<InlineMath math="A \subset A \cup N \subset A \cup Z" /> と単調性より</p>
                <BlockMath math="\mu(A) \le \nu(A \cup N) \le \mu(A) + \mu(Z) = \mu(A)" />
                <p>なので、<InlineMath math="\nu(A \cup N) = \mu(A) = \overline{\mu}(A \cup N)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                完備でない例として挙げた Example 1.4-6 の測度空間で、完備化を具体的に計算してみます。
            </p>

            <ContentBox type="example" title="Example 1.6-1 (有限集合での完備化)">
                <p><InlineMath math="X = \{1, 2, 3\}" />、<InlineMath math="\mathcal{A} = \{\emptyset, \{1\}, \{2, 3\}, X\}" />、<InlineMath math="\mu(\{1\}) = 1" />、<InlineMath math="\mu(\{2, 3\}) = 0" /> とする（Example 1.4-6）。零集合は <InlineMath math="\emptyset" /> と <InlineMath math="\{2, 3\}" /> なので、零集合に含まれる集合は <InlineMath math="\emptyset, \{2\}, \{3\}, \{2, 3\}" /> である。</p>
                <p><InlineMath math="A \cup N" /> の形の集合を求めると、<InlineMath math="A = \emptyset" /> から <InlineMath math="\{2\}, \{3\}" /> が、<InlineMath math="A = \{1\}" /> から <InlineMath math="\{1, 2\}, \{1, 3\}" /> が新たに加わる。したがって <InlineMath math="\overline{\mathcal{A}} = 2^X" /> であり、</p>
                <BlockMath math="\overline{\mu}(E) = \begin{cases} 1 & (1 \in E) \\ 0 & (1 \notin E) \end{cases}" />
                <p>となる。たとえば <InlineMath math="\overline{\mu}(\{1, 3\}) = \mu(\{1\}) = 1" />、<InlineMath math="\overline{\mu}(\{2\}) = \mu(\emptyset) = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                完備化は、元の測度を完備にする拡張のうちで最も小さいものです。どんな完備な拡張も、完備化を必ず含んでいます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.6-1 (完備化の最小性)">
                <p><InlineMath math="(X, \mathcal{A}', \mu')" /> を完備な測度空間とし、<InlineMath math="\mathcal{A} \subset \mathcal{A}'" />、<InlineMath math="\mathcal{A}" /> 上で <InlineMath math="\mu' = \mu" /> であるとする。このとき <InlineMath math="\overline{\mathcal{A}} \subset \mathcal{A}'" /> であり、<InlineMath math="\overline{\mathcal{A}}" /> 上で <InlineMath math="\mu' = \overline{\mu}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A \in \mathcal{A}" />、<InlineMath math="N \subset Z" />、<InlineMath math="Z \in \mathcal{A}" />、<InlineMath math="\mu(Z) = 0" /> とする。<InlineMath math="\mu'(Z) = \mu(Z) = 0" /> と <InlineMath math="\mu'" /> の完備性から <InlineMath math="N \in \mathcal{A}'" /> であり、<InlineMath math="\mu'(N) = 0" /> である。よって <InlineMath math="A \cup N \in \mathcal{A}'" /> であり、</p>
                <BlockMath math="\mu(A) \le \mu'(A \cup N) \le \mu'(A) + \mu'(N) = \mu(A)" />
                <p>より <InlineMath math="\mu'(A \cup N) = \mu(A) = \overline{\mu}(A \cup N)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                零集合が大きい測度では、完備化によって可測集合族が大きく広がります。極端な例がディラック測度です。
            </p>

            <ContentBox type="example" title="Example 1.6-2 (ディラック測度の完備化)">
                <p><InlineMath math="(\mathbb{R}, \mathcal{B}(\mathbb{R}), \delta_0)" /> を考える。<InlineMath math="\mathbb{R} \setminus \{0\}" /> はボレル集合で <InlineMath math="\delta_0(\mathbb{R} \setminus \{0\}) = 0" /> なので、<InlineMath math="0" /> を含まない集合はすべて零集合に含まれる。</p>
                <p>任意の <InlineMath math="E \subset \mathbb{R}" /> について、<InlineMath math="0 \notin E" /> ならば <InlineMath math="E = \emptyset \cup E" />、<InlineMath math="0 \in E" /> ならば <InlineMath math="E = \{0\} \cup (E \setminus \{0\})" /> と書けるので、<InlineMath math="E" /> は完備化の可測集合族に属する。したがって <InlineMath math="\overline{\mathcal{B}(\mathbb{R})} = 2^{\mathbb{R}}" /> であり、<InlineMath math="\overline{\delta_0}(E)" /> は <InlineMath math="0 \in E" /> のとき <InlineMath math="1" />、そうでないとき <InlineMath math="0" /> である。完備化の可測集合族は、元の測度に依存する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ルベーグ測度との関係</h2>

            <p className="leading-relaxed">
                §1.5 で、ルベーグ可測集合族 <InlineMath math="\mathcal{L}" /> がボレル集合族より真に大きいことを見ました。その差がちょうど「零集合の部分集合」で説明できることを示します。
            </p>

            <ContentBox type="theorem" title="Theorem 1.6-2 (ボレル測度の完備化)">
                <p><InlineMath math="\mathcal{B}(\mathbb{R})" /> 上に制限したルベーグ測度 <InlineMath math="(\mathbb{R}, \mathcal{B}(\mathbb{R}), \lambda)" /> の完備化は <InlineMath math="(\mathbb{R}, \mathcal{L}, \lambda)" /> である。特に、任意の <InlineMath math="A \in \mathcal{L}" /> は、ボレル集合 <InlineMath math="F" /> とボレルな零集合に含まれる集合 <InlineMath math="N" /> によって <InlineMath math="A = F \cup N" /> と表される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>完備化を <InlineMath math="(\mathbb{R}, \overline{\mathcal{B}}, \overline{\lambda})" /> と書く。</p>
                <p><b><InlineMath math="\overline{\mathcal{B}} \subset \mathcal{L}" /></b>：<InlineMath math="(\mathbb{R}, \mathcal{L}, \lambda)" /> は完備で（Proposition 1.4-3）、<InlineMath math="\mathcal{B}(\mathbb{R}) \subset \mathcal{L}" />（Theorem 1.4-1）上で元の測度と一致する。Proposition 1.6-1 より <InlineMath math="\overline{\mathcal{B}} \subset \mathcal{L}" /> であり、<InlineMath math="\overline{\mathcal{B}}" /> 上で <InlineMath math="\lambda = \overline{\lambda}" /> である。</p>
                <p><b><InlineMath math="\mathcal{L} \subset \overline{\mathcal{B}}" /></b>：<InlineMath math="A \in \mathcal{L}" /> とする。正則性（Theorem 1.4-2）より、各 <InlineMath math="n" /> について閉集合 <InlineMath math="F_n" /> と開集合 <InlineMath math="U_n" /> で <InlineMath math="F_n \subset A \subset U_n" />、<InlineMath math="\lambda(U_n \setminus F_n) < 1/n" /> をみたすものがある。</p>
                <BlockMath math="F = \bigcup_n F_n, \qquad G = \bigcap_n U_n" />
                <p>とおくと、<InlineMath math="F" /> は <InlineMath math="F_\sigma" /> 集合、<InlineMath math="G" /> は <InlineMath math="G_\delta" /> 集合で、ともにボレル集合であり、<InlineMath math="F \subset A \subset G" /> である。すべての <InlineMath math="n" /> について <InlineMath math="G \setminus F \subset U_n \setminus F_n" /> なので <InlineMath math="\lambda(G \setminus F) = 0" /> である。よって</p>
                <BlockMath math="A = F \cup (A \setminus F), \qquad A \setminus F \subset G \setminus F" />
                <p>と分解でき、<InlineMath math="A \in \overline{\mathcal{B}}" /> である。以上で <InlineMath math="\overline{\mathcal{B}} = \mathcal{L}" /> であり、測度も一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                証明で作った <InlineMath math="G_\delta" /> 集合 <InlineMath math="G" /> は、元の集合と測度 <InlineMath math="0" /> の差しかありません。可算集合で、その様子を具体的に確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 1.6-3 (<InlineMath math="G_\delta" /> 集合による近似)</span>}>
                <p><InlineMath math="A = \mathbb{Q}" /> とし、<InlineMath math="\mathbb{Q} = \{q_1, q_2, \dots\}" /> と並べる。各 <InlineMath math="n" /> について</p>
                <BlockMath math="U_n = \bigcup_{k=1}^\infty \Bigl(q_k - \frac{1}{2^{k+2} n},\ q_k + \frac{1}{2^{k+2} n}\Bigr)" />
                <p>とおくと、<InlineMath math="U_n" /> は <InlineMath math="\mathbb{Q}" /> を含む開集合で、<InlineMath math="\displaystyle \lambda(U_n) \le \sum_k 2^{-k-1} / n = 1/(2n) < 1/n" /> である。<InlineMath math="\displaystyle G = \bigcap_n U_n" /> は <InlineMath math="\mathbb{Q}" /> を含む <InlineMath math="G_\delta" /> 集合で、すべての <InlineMath math="n" /> について <InlineMath math="\lambda(G) \le \lambda(U_n) < 1/n" /> なので <InlineMath math="\lambda(G) = 0" />、したがって <InlineMath math="\lambda(G \setminus \mathbb{Q}) = 0" /> である。</p>
                <p>なお <InlineMath math="G" /> は稠密な開集合の可算共通部分なので、ベールの範疇（はんちゅう）定理により非可算であることが知られている。したがって <InlineMath math="G \neq \mathbb{Q}" /> であり、差 <InlineMath math="G \setminus \mathbb{Q}" /> は空でないが測度は <InlineMath math="0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                完備化は技術的な操作に見えますが、実際の解析では重要な役割を果たします。
            </p>

            <ContentBox type="remark" title="完備化の応用上の意義：a.e. で定義された関数と積測度">
                <p>完備な測度空間では、可測関数を零集合上で任意に変更しても可測性が保たれます。そのため「ほとんど至るところで定義された関数」や「ほとんど至るところで等しい関数」を、可測性を気にせずに扱えます。この自由は、第3章の積分論や第4章の <InlineMath math="L^p" /> 空間で、関数を a.e. で同一視するときに役立ちます。</p>
                <p>一方、完備性は積をとると失われることがあります。<InlineMath math="\mathcal{L}" /> どうしの積 <InlineMath math="\sigma" />-加法族の上の積測度は完備ではなく、その完備化が <InlineMath math="\mathbb{R}^2" /> のルベーグ測度になります。このため、フビニの定理を完備な測度で使うときには、断面の可測性が「ほとんどすべての」点でしか保証されないという注意が必要です（§5.4）。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「測度空間の完備化」を学びました。大切な点を次に整理します。次の第2章では「可測関数」を学びます。
            </p>

            <ContentBox type="note" title="§1.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>可測集合に零集合の部分集合を付け加えた集合族 <InlineMath math="\overline{\mathcal{A}}" /> は <InlineMath math="\sigma" />-加法族で、<InlineMath math="\overline{\mu}(A \cup N) = \mu(A)" /> は完備な測度を定める（完備化）。</li>
                    <li>完備化は、<InlineMath math="\mu" /> の完備な拡張のうちで最小のものである。</li>
                    <li>ボレル集合族上のルベーグ測度の完備化は <InlineMath math="(\mathbb{R}, \mathcal{L}, \lambda)" /> であり、ルベーグ可測集合はボレル集合と零集合の部分集合の和として書ける。</li>
                    <li>ルベーグ可測集合 <InlineMath math="A" /> は、<InlineMath math="F_\sigma" /> 集合 <InlineMath math="F" /> と <InlineMath math="G_\delta" /> 集合 <InlineMath math="G" /> で <InlineMath math="F \subset A \subset G" />、<InlineMath math="\lambda(G \setminus F) = 0" /> と挟める。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
