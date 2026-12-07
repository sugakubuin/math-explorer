import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HenkinConstruction() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">本節では、無矛盾な理論 <InlineMath math="T" /> からそのモデルを構成します。材料は言語の記号しかないので、閉項そのものを対象領域の元にします。この方法は1949年のヘンキンによる証明に基づきます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">証人と極大性</h2>
            <p className="leading-relaxed">閉項を元にしたモデルを作るには、2つの問題があります。「<InlineMath math="\exists x\, \varphi" />」が正しいとされるのに、それを満たす閉項がないかもしれないこと、そして、正しい文を決めきれていないかもしれないことです。</p>

            <ContentBox type="definition" title="Definition 5.2-1 (ヘンキン理論)">
                <p>言語 <InlineMath math="\mathcal{L}" /> の理論 <InlineMath math="\Delta" /> について、次のように定める。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li>すべての文 <InlineMath math="\sigma" /> で <InlineMath math="\sigma \in \Delta" /> または <InlineMath math="\neg\sigma \in \Delta" /> となり、かつ無矛盾なとき、<InlineMath math="\Delta" /> は<b>極大無矛盾（maximal consistent）</b>であるという。</li>
                    <li>自由変数が高々 <InlineMath math="x" /> だけの任意の論理式 <InlineMath math="\varphi" /> に対し、ある定数記号 <InlineMath math="c" /> があって、<InlineMath math="\exists x\, \varphi \to \varphi[c/x]" /> が <InlineMath math="\Delta" /> に属するとき、<InlineMath math="\Delta" /> は<b>証人をもつ（Henkin 性をもつ）</b>という。このときの <InlineMath math="c" /> を<b>証人（witness）</b>という。</li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 (証人がない理論)">
                <p>言語 <InlineMath math="\{0, S, P\}" />（<InlineMath math="P" /> は1項述語記号）の理論 <InlineMath math="T = \{P(\overline{n}) \mid n \in \mathbb{N}\} \cup \{\exists x\, \neg P(x)\}" /> は無矛盾である。自然数に1点を付け加え、その点だけで <InlineMath math="P" /> が偽になる構造がモデルになるからである。しかし <InlineMath math="\neg P" /> を満たすと <InlineMath math="T" /> が指定する閉項はない。閉項からモデルを作るには、そのような元の名前を言語に追加する必要がある。</p>
            </ContentBox>
            <p className="leading-relaxed">まず、証人を追加しても無矛盾性が壊れないことを示します。</p>

            <ContentBox type="lemma" title="Lemma 5.2-1 (証人の追加)">
                <p><InlineMath math="T" /> が無矛盾な <InlineMath math="\mathcal{L}" />-理論ならば、定数記号を追加した言語 <InlineMath math="\mathcal{L}^*" /> と、<InlineMath math="T" /> を含み証人をもつ無矛盾な <InlineMath math="\mathcal{L}^*" />-理論 <InlineMath math="T^*" /> が存在する。さらに <InlineMath math="\mathcal{L}^*" /> の記号の個数は <InlineMath math="|\mathcal{L}| + \aleph_0" /> 以下にできる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathcal{L}_0 = \mathcal{L}" /> とする。<InlineMath math="\mathcal{L}_n" /> の自由変数が高々1個の論理式 <InlineMath math="\varphi" />（その変数を <InlineMath math="x" /> とする）ごとに、新しい定数 <InlineMath math="c_\varphi" /> を加えた言語を <InlineMath math="\mathcal{L}_{n+1}" /> とする。<InlineMath math="\displaystyle \mathcal{L}^* = \bigcup_n \mathcal{L}_n" /> とし、<InlineMath math="T" /> にすべての文 <InlineMath math="\exists x\, \varphi \to \varphi[c_\varphi/x]" />（<b>ヘンキン公理</b>）を加えたものを <InlineMath math="T^*" /> とする。<InlineMath math="\mathcal{L}^*" /> のどの論理式もある <InlineMath math="\mathcal{L}_n" /> に属するので、<InlineMath math="T^*" /> は証人をもつ。記号の個数の評価は、各段階で論理式が <InlineMath math="|\mathcal{L}| + \aleph_0" /> 個以下であることによる。</p>
                <p>無矛盾性を示す。まず <InlineMath math="T" /> は <InlineMath math="\mathcal{L}^*" /> でも無矛盾である。矛盾の証明があれば、新しい定数を未使用の変数に置き換えて <InlineMath math="\mathcal{L}" /> の証明にできるからである。次に、<InlineMath math="T" /> に有限個のヘンキン公理を加えた集合の無矛盾性を、個数に関する帰納法で示す。加える公理のうち、定数の段階が最大のもの <InlineMath math="\exists x\, \varphi \to \varphi[c/x]" /> を選ぶ。<InlineMath math="c" /> は、<InlineMath math="T" />、残りの公理の集合、<InlineMath math="\varphi" /> のどれにも現れない。残りと <InlineMath math="T" /> の合併を <InlineMath math="S" /> とし、帰納法の仮定により <InlineMath math="S" /> は無矛盾である。<InlineMath math="S" /> にこの公理を加えると矛盾するならば、<InlineMath math="S" /> はその否定を証明する。よって <InlineMath math="S \vdash \exists x\, \varphi" /> かつ <InlineMath math="S \vdash \neg\varphi[c/x]" /> である。定数に関する一般化（Theorem 4.2-3）により <InlineMath math="S \vdash \forall x\, \neg\varphi" /> となるが、これは <InlineMath math="\exists x\, \varphi = \neg\forall x\, \neg\varphi" /> と合わせて <InlineMath math="S" /> の矛盾を意味する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次に、理論をこれ以上増やせないところまで拡大します。</p>

            <ContentBox type="lemma" title="Lemma 5.2-2 (極大無矛盾理論への拡大)">
                <p>無矛盾な理論 <InlineMath math="S" /> は、同じ言語の極大無矛盾な理論 <InlineMath math="\Delta" /> に拡大できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S" /> を含む無矛盾な理論の全体を、包含関係で順序づける。空でない鎖の合併は、<InlineMath math="S" /> を含み、Proposition 4.3-2 (2) により無矛盾である。実際、有限部分集合は鎖のある一つの要素に含まれる。ツォルンの補題により、極大な要素 <InlineMath math="\Delta" /> がある。</p>
                <p>任意の文 <InlineMath math="\sigma" /> について、<InlineMath math="\Delta \cup \{\sigma\}" /> が無矛盾なら、極大性により <InlineMath math="\sigma \in \Delta" /> である。矛盾するなら <InlineMath math="\Delta \vdash \neg\sigma" /> なので、<InlineMath math="\Delta \cup \{\neg\sigma\}" /> は無矛盾であり、<InlineMath math="\neg\sigma \in \Delta" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ヘンキン公理は拡大しても残るので、<InlineMath math="T^*" /> の拡大 <InlineMath math="\Delta" /> は極大無矛盾で、しかも証人をもちます。極大無矛盾な理論は証明について閉じています。つまり <InlineMath math="\Delta \vdash \sigma" /> ならば <InlineMath math="\sigma \in \Delta" /> です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">項モデル</h2>
            <p className="leading-relaxed">以下、<InlineMath math="\Delta" /> を証人をもつ極大無矛盾な理論とします。閉項は少なくとも一つ存在します。証人の定数があるからです。</p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (項モデルと真理補題)">
                <p><InlineMath math="\Delta" /> の言語の閉項の全体を、関係「<InlineMath math="(s = t) \in \Delta" />」で割った集合を対象領域とする構造 <InlineMath math="\mathcal{M}_\Delta" /> が定まり、すべての文 <InlineMath math="\sigma" /> について次の2条件は同値である。</p>
                <BlockMath math="\mathcal{M}_\Delta \models \sigma, \qquad \sigma \in \Delta" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="s \sim t" /> を <InlineMath math="(s = t) \in \Delta" /> と定める。(E1)、(E2) と <InlineMath math="\Delta" /> が証明について閉じていることから、<InlineMath math="\sim" /> は同値関係である。<InlineMath math="t" /> の同値類を <InlineMath math="[t]" /> と書き、次のように解釈を定める。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="c" /> の解釈は <InlineMath math="[c]" /></li>
                    <li><InlineMath math="f" /> の解釈は <InlineMath math="([t_1], \dots, [t_n]) \mapsto [f(t_1, \dots, t_n)]" /></li>
                    <li><InlineMath math="R" /> の解釈は、<InlineMath math="R(t_1, \dots, t_n) \in \Delta" /> となる <InlineMath math="([t_1], \dots, [t_n])" /> の全体</li>
                </ul>
                <p>(E2) により、これらは代表元の選び方によらない。項の帰納法により、閉項の値は <InlineMath math="t^{\mathcal{M}_\Delta} = [t]" /> である。</p>
                <p>主張を、<InlineMath math="\sigma" /> に含まれる <InlineMath math="\neg, \to, \forall" /> の個数に関する帰納法で示す。原子文の場合は定義による。<InlineMath math="\neg\alpha" /> の場合は、<InlineMath math="\Delta" /> が <InlineMath math="\alpha" /> と <InlineMath math="\neg\alpha" /> のちょうど一方を含むことによる。<InlineMath math="\alpha \to \beta" /> の場合は Lemma 1.4-2 の証明と同じである。</p>
                <p><InlineMath math="\forall x\, \psi" /> の場合。対象領域の元はすべて閉項の類なので、代入の補題により、<InlineMath math="\mathcal{M}_\Delta \models \forall x\, \psi" /> はすべての閉項 <InlineMath math="t" /> で <InlineMath math="\mathcal{M}_\Delta \models \psi[t/x]" /> となることと同値である。帰納法の仮定により、これはすべての <InlineMath math="t" /> で <InlineMath math="\psi[t/x] \in \Delta" /> となることと同値である。<InlineMath math="\forall x\, \psi \in \Delta" /> ならば、(Q1) によりこの条件が成り立つ。逆に <InlineMath math="\forall x\, \psi \notin \Delta" /> ならば <InlineMath math="\neg\forall x\, \psi \in \Delta" /> である。<InlineMath math="\forall x\, \neg\neg\psi \vdash \forall x\, \psi" /> なので、<InlineMath math="\neg\forall x\, \neg\neg\psi" />、すなわち <InlineMath math="\exists x\, \neg\psi" /> が <InlineMath math="\Delta" /> に属する。証人 <InlineMath math="c" /> についてのヘンキン公理から <InlineMath math="\neg\psi[c/x] \in \Delta" /> となり、<InlineMath math="\psi[c/x] \notin \Delta" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">以上をまとめて、モデルの存在が得られます。</p>

            <ContentBox type="theorem" title="Theorem 5.2-2 (モデル存在定理)">
                <p>無矛盾な <InlineMath math="\mathcal{L}" />-理論 <InlineMath math="T" /> は、濃度が <InlineMath math="|\mathcal{L}| + \aleph_0" /> 以下のモデルをもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 5.2-1 で <InlineMath math="T^*" /> を作り、Lemma 5.2-2 で極大無矛盾な <InlineMath math="\Delta" /> に拡大する。<InlineMath math="\Delta" /> は <InlineMath math="T" /> を含むので、Theorem 5.2-1 により <InlineMath math="\mathcal{M}_\Delta" /> は <InlineMath math="T" /> のすべての文を真にする。<InlineMath math="\mathcal{M}_\Delta" /> で <InlineMath math="\mathcal{L}" /> にない定数の解釈を忘れれば、<InlineMath math="T" /> のモデルとなる <InlineMath math="\mathcal{L}" />-構造が得られる。対象領域の濃度は、閉項の個数を超えないので、<InlineMath math="|\mathcal{L}| + \aleph_0" /> 以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この結果を具体例で確かめます。</p>

            <ContentBox type="example" title="Example 5.2-2 (項モデルの様子)">
                <p>言語 <InlineMath math="\{c, d\}" />（定数2個）の理論 <InlineMath math="T = \{c = d\}" /> では、<InlineMath math="\Delta" /> の中で <InlineMath math="[c] = [d]" /> となる。一方、証人の定数がどの類に入るかは、<InlineMath math="\Delta" /> の選び方による。項モデルは一通りには定まらないが、どの選び方でも <InlineMath math="T" /> のモデルが得られる。</p>
            </ContentBox>
            <p className="leading-relaxed">これで Theorem 5.1-1 の証明が完結しました。</p>

            <ContentBox type="remark" title="どこに選択公理を使ったか">
                <p>極大無矛盾理論への拡大で、ツォルンの補題を使いました。言語が可算なら、文を順に並べて決めていくことができ（Lemma 1.4-1 と同じ方法）、選択公理は不要です。非可算な言語の完全性定理は、ZF の上では「ブール代数の素イデアル定理」と同値になることが知られており、選択公理より真に弱い原理です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>証人の定数とヘンキン公理を加えても、無矛盾性は保たれる。</li>
                    <li>無矛盾な理論は、極大無矛盾な理論に拡大できる。</li>
                    <li>閉項を同値関係で割ると、<InlineMath math="\Delta" /> の文がちょうど真になるモデルができる。</li>
                    <li>無矛盾な理論は、濃度 <InlineMath math="|\mathcal{L}| + \aleph_0" /> 以下のモデルをもつ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
