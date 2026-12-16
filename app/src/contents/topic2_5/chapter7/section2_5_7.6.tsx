import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SequentialCompactness() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                これまで扱ってきた「任意の開被覆から有限部分被覆を取り出せる」というコンパクト性の定義は、非常に強力ですが、やや扱いにくい側面もあります。
                一方、点列（シーケンス）の収束性に注目した<strong>逐次コンパクト性 (Sequential Compactness)</strong> は、微積分学での議論と親和性が高く、直感的にも理解しやすい概念です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">逐次コンパクト性の定義</h2>

            <p>
                逐次コンパクト性は、集合内の任意の点列が「お行儀よく」振る舞うことを要求します。
            </p>

            <ContentBox type="definition" title="Definition 7.6-1 (逐次コンパクト性)">
                <p>
                    位相空間 <InlineMath math="X" /> が<strong>逐次コンパクト (Sequentially compact)</strong> であるとは、
                    <InlineMath math="X" /> 内の任意の点列 <InlineMath math="\{x_n\}_{n=1, 2, \dots}" /> が、
                    <InlineMath math="X" /> 内の点に収束する<strong>部分列</strong>を持つことをいう。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.6-1 (逐次コンパクトな集合の例)">
                <p>閉区間 <InlineMath math="[0, 1]" /> は逐次コンパクトである。<InlineMath math="[0, 1]" /> 内の点列 <InlineMath math="\{x_n\}" /> は有界であるから、ボルツァーノ＝ワイエルシュトラスの定理より収束部分列 <InlineMath math="x_{n_k} \to x" /> をもち、<InlineMath math="[0, 1]" /> は閉集合であるから <InlineMath math="x \in [0, 1]" /> である。</p>
                <p className="mt-2">一方、開区間 <InlineMath math="(0, 1)" /> は逐次コンパクトでない。点列 <InlineMath math="x_n = 1/n" /> は <InlineMath math="0" /> に収束するので、任意の部分列も <InlineMath math="0 \notin (0, 1)" /> に収束し、<InlineMath math="(0, 1)" /> 内の点に収束する部分列をもたない。</p>
            </ContentBox>

            <p className="mt-4">
                つまり、「無限に点があっても、どこか一点に凝縮していく部分が必ず見つかる」という性質です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">距離空間における同値性</h2>

            <p>
                一般の位相空間では、コンパクト性と逐次コンパクト性は必ずしも一致しません。
                しかし、距離空間（より一般には第一可算空間）という枠組みの中では、これらは完全に同等な概念となります。
            </p>

            <ContentBox type="theorem" title="Theorem 7.6-1 (距離空間におけるコンパクト性の同値条件)">
                <p>距離空間 <InlineMath math="X" /> について、次の条件は互いに同値である。</p>
                <p className="mt-2">(1) <InlineMath math="X" /> はコンパクトである。</p>
                <p className="mt-2">(2) <InlineMath math="X" /> は逐次コンパクトである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\Longrightarrow" /> (2)：<InlineMath math="X" /> をコンパクトとし、<InlineMath math="\{x_n\}" /> を点列とする。収束する部分列がないと仮定する。このとき、各点 <InlineMath math="x \in X" /> には、<InlineMath math="x_n \in U_x" /> となる <InlineMath math="n" /> が有限個しかないような開近傍 <InlineMath math="U_x" /> が存在する。実際、そうでなければ、<InlineMath math="x" /> の任意の近傍が無限個の <InlineMath math="x_n" /> を含むから、<InlineMath math="n_1 < n_2 < \cdots" /> を <InlineMath math="x_{n_k} \in B(x, 1/k)" /> となるようにとれて、<InlineMath math="x_{n_k} \to x" /> となり仮定に反する。<InlineMath math="\{U_x\}_{x \in X}" /> は <InlineMath math="X" /> の開被覆であるから、有限部分被覆 <InlineMath math="U_{x_1}, \dots, U_{x_m}" /> がある。しかし各 <InlineMath math="U_{x_i}" /> は有限個の <InlineMath math="n" /> について <InlineMath math="x_n" /> を含むだけであるから、<InlineMath math="\displaystyle \bigcup_i U_{x_i} = X" /> はすべての <InlineMath math="x_n" />（<InlineMath math="n" /> は無限個）を含むことができず、矛盾する。</p>
                <p className="mt-2">(2) <InlineMath math="\Longrightarrow" /> (1)：<InlineMath math="X" /> を逐次コンパクトとし、<InlineMath math="\mathcal{U}" /> を <InlineMath math="X" /> の開被覆とする。</p>
                <p className="mt-2">(a) ルベーグ数の存在：ある <InlineMath math="\delta > 0" /> が存在して、任意の <InlineMath math="x \in X" /> について開球 <InlineMath math="B(x, \delta)" /> は <InlineMath math="\mathcal{U}" /> のある元に含まれる。実際、そうでなければ、各 <InlineMath math="n" /> について、<InlineMath math="B(x_n, 1/n)" /> が <InlineMath math="\mathcal{U}" /> のどの元にも含まれないような <InlineMath math="x_n" /> がある。逐次コンパクト性により、部分列 <InlineMath math="x_{n_k} \to x^*" /> がとれる。<InlineMath math="x^* \in U \in \mathcal{U}" /> をみたす <InlineMath math="U" /> と、<InlineMath math="B(x^*, \varepsilon) \subset U" /> となる <InlineMath math="\varepsilon > 0" /> をとる。十分大きい <InlineMath math="k" /> について <InlineMath math="d(x_{n_k}, x^*) < \varepsilon/2" /> かつ <InlineMath math="1/n_k < \varepsilon/2" /> であるから、<InlineMath math="B(x_{n_k}, 1/n_k) \subset B(x^*, \varepsilon) \subset U" /> となり矛盾する。</p>
                <p className="mt-2">(b) 全有界性：任意の <InlineMath math="\varepsilon > 0" /> について、<InlineMath math="X" /> は有限個の半径 <InlineMath math="\varepsilon" /> の開球で覆われる。そうでなければ、<InlineMath math="x_1" /> をとり、<InlineMath math="x_{n+1} \notin B(x_1, \varepsilon) \cup \dots \cup B(x_n, \varepsilon)" /> となる <InlineMath math="x_{n+1}" /> を帰納的にとれる。このとき <InlineMath math="m \neq n" /> について <InlineMath math="d(x_m, x_n) \geq \varepsilon" /> であるから、<InlineMath math="\{x_n\}" /> は収束部分列をもたず、矛盾する。</p>
                <p className="mt-2">(c) (a) の <InlineMath math="\delta" /> について、(b) より <InlineMath math="X = B(y_1, \delta) \cup \dots \cup B(y_k, \delta)" /> となる <InlineMath math="y_1, \dots, y_k" /> がとれる。各 <InlineMath math="B(y_i, \delta)" /> は <InlineMath math="\mathcal{U}" /> のある元 <InlineMath math="U_i" /> に含まれるから、<InlineMath math="X = U_1 \cup \dots \cup U_k" /> であり、有限部分被覆が得られた。よって <InlineMath math="X" /> はコンパクトである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                距離空間でのコンパクト性と逐次コンパクト性の関係を、例で確かめます。
            </p>
            <ContentBox type="example" title="Example 7.6-2 (コンパクト性と逐次コンパクト性の確認)">
                <p><InlineMath math="\mathbb{R}" /> の部分空間（距離空間）について、<InlineMath math="[0, 1]" /> はコンパクトであり（Theorem 7.5-1）、逐次コンパクトでもある（Example 7.6-1）。<InlineMath math="(0, 1)" /> はコンパクトでなく（Example 7.1-3）、逐次コンパクトでもない。<InlineMath math="\mathbb{R}" /> も、点列 <InlineMath math="x_n = n" /> が収束部分列をもたないので逐次コンパクトでなく、コンパクトでもない。いずれも Theorem 7.6-1 の同値と整合する。</p>
            </ContentBox>


            <p>
                逐次コンパクト性は、実解析で学ぶ定理とも関わっています。
            </p>
            <ContentBox type="remark" title="ボルツァーノ＝ワイエルシュトラスの定理との関係">
                <p>
                    実数直線 <InlineMath math="\mathbb{R}" /> における「有界な点列は収束する部分列を持つ」という<strong>ボルツァーノ＝ワイエルシュトラスの定理</strong>は、この逐次コンパクト性の文脈で理解できます。
                    ハイネ＝ボレルの定理によれば、<InlineMath math="\mathbb{R}^n" /> の有界閉集合はコンパクトであり、したがって逐次コンパクトでもあります。この事実は、解析学における収束性の議論の強力な基盤となっています。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一般の位相空間での違い</h2>

            <p>
                距離空間を離れると、これらの概念には「ずれ」が生じます。
            </p>

            <ul className="list-disc list-inside space-y-4 font-normal mt-4 ml-4">
                <li>
                    <strong>コンパクトだが逐次コンパクトでない例</strong>: 
                    積空間 <InlineMath math="[0, 1]^{[0, 1]}" />（Example 7.6-3）。
                    空間全体はコンパクト（チコノフの定理より）ですが、点列が収束する部分列を持たないことがあります。
                </li>
                <li>
                    <strong>逐次コンパクトだがコンパクトでない例</strong>:
                    最小の非可算順序数までの集合 <InlineMath math="[0, \omega_1)" /> など。
                    任意の点列は収束部分列を持ちますが、開被覆 <InlineMath math="\{[0, \alpha)\}_{\alpha < \omega_1}" /> からは有限部分被覆が選べません（詳細は割愛します）。
                </li>
            </ul>

            <p className="mt-4">
                このように、一般の位相空間では「開被覆（大域的）」と「点列（可算・局所的）」の間には超えられない壁がある場合があります。第9章で距離空間を詳しく学ぶ際にこの違いを再確認します。
            </p>

            <ContentBox type="example" title="Example 7.6-3 (コンパクトだが逐次コンパクトでない空間)">
                <p><InlineMath math="\displaystyle X = [0, 1]^{[0, 1]} = \prod_{t \in [0, 1]} [0, 1]" />（積位相）は、チコノフの定理（Theorem 7.4-1）よりコンパクトである。<InlineMath math="d_n: [0, 1] \to [0, 1]" /> を、<InlineMath math="t" /> の二進展開（<InlineMath math="1" /> が無限に続かないもの）の第 <InlineMath math="n" /> 桁とすると、<InlineMath math="\{d_n\}" /> は <InlineMath math="X" /> の点列である。任意の部分列 <InlineMath math="\{d_{n_k}\}" /> について、第 <InlineMath math="n_k" /> 桁が（<InlineMath math="k" /> が偶数のとき）<InlineMath math="1" />、それ以外の桁がすべて <InlineMath math="0" /> である <InlineMath math="t" /> をとる。このとき <InlineMath math="d_{n_k}(t)" /> は <InlineMath math="k" /> について <InlineMath math="0, 1" /> を交互にとるから収束しない。積位相での収束は各成分での収束であるから（射影 <InlineMath math="p_t" /> は連続）、<InlineMath math="\{d_{n_k}\}" /> は <InlineMath math="X" /> で収束しない。よって <InlineMath math="X" /> は逐次コンパクトでない。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「逐次コンパクト性」の内容を、次にまとめます。続く §7.7 では「ネットとフィルター」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§7.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>逐次コンパクト</strong>：任意の点列が収束する部分列を持つ。</li>
                    <li><strong>距離空間</strong>においては、コンパクト性と逐次コンパクト性は<strong>同値</strong>。</li>
                    <li>一般の位相空間では両者は一致しない場合があり、コンパクト性はより強力な「位相的有限性」を表している。</li>
                    <li>距離空間では、コンパクト性と逐次コンパクト性は同値であるが、一般の位相空間では一致しない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
