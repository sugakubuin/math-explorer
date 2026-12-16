import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Section2_2_7_3() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節では、1つの関数 <InlineMath math="g(\mathbf{x}) = 0" /> で表される制約の下での極値問題を考えました。しかし、実際の応用問題では、複数の制約条件が同時に課されることがよくあります。
                例えば、3次元空間内で「2つの曲面の交線」として定まる曲線上での極値を求めるようなケースです。
                ここでは、ラグランジュの未定乗数法を複数の等式制約がある場合へ自然に拡張します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">複数制約の場合</h2>

            <p>
                制約条件が <InlineMath math="m" /> 個（ただし <InlineMath math="m < n" />）ある場合の定理を定式化します。各制約条件ごとに1つずつ、合計 <InlineMath math="m" /> 個の未定乗数 <InlineMath math="\lambda_1, \dots, \lambda_m" /> が必要になります。
            </p>

            <ContentBox type="theorem" title="Theorem 7.3-1 (複数等式制約のラグランジュ条件)">
                <p>
                    <InlineMath math="D \subset \mathbb{R}^n" /> を開集合とし、関数 <InlineMath math="f, g_1, \dots, g_m: D \to \mathbb{R}" /> は <InlineMath math="D" /> 上で <InlineMath math="C^1" /> 級であるとする（<InlineMath math="m < n" />）。
                </p>
                <p className="mt-2">
                    制約条件の集合を <InlineMath math="S = \{\mathbf{x} \in D \mid g_1(\mathbf{x}) = 0, \dots, g_m(\mathbf{x}) = 0\}" /> とし、点 <InlineMath math="\mathbf{a} \in S" /> において、関数 <InlineMath math="f" /> が <InlineMath math="S" /> 上の局所的極値をとると仮定する。
                </p>
                <p className="mt-2">
                    さらに、点 <InlineMath math="\mathbf{a}" /> は制約条件の<strong>正則点</strong>である、すなわち <InlineMath math="m" /> 個の勾配ベクトル
                </p>
                <BlockMath math="\nabla g_1(\mathbf{a}), \dots, \nabla g_m(\mathbf{a})" />
                <p>
                    が線形独立である（これは、<InlineMath math="g_1, \dots, g_m" /> のヤコビ行列のランクが <InlineMath math="m" /> であることと同値）と仮定する。
                </p>
                <p className="mt-2">
                    このとき、ある実数 <InlineMath math="\lambda_1, \dots, \lambda_m" /> が存在して、次の等式が成り立つ：
                </p>
                <BlockMath math="\nabla f(\mathbf{a}) = \sum_{j=1}^m \lambda_j \nabla g_j(\mathbf{a})" />
            </ContentBox>

            <p>
                幾何学的には、点 <InlineMath math="\mathbf{a}" /> において目的関数の勾配ベクトル <InlineMath math="\nabla f(\mathbf{a})" /> が、<InlineMath math="m" /> 個の制約曲面の法線ベクトルたち <InlineMath math="\nabla g_j(\mathbf{a})" /> が張る空間（法空間）に含まれていることを意味します。
                言い換えると、接空間（法空間の直交補空間）の方向に動いても、一次近似の範囲では <InlineMath math="f" /> の値が変化しない（＝停留している）状態です。
            </p>
            <p>
                複数制約の場合のラグランジアン関数 <InlineMath math="L" /> も自然に定義できます。
            </p>
            <BlockMath math="L(\mathbf{x}, \lambda_1, \dots, \lambda_m) = f(\mathbf{x}) - \sum_{j=1}^m \lambda_j g_j(\mathbf{x})" />
            <p>
                このとき、無制約の停留点条件 <InlineMath math="\nabla_{(\mathbf{x}, \mathbf{\lambda})} L = \mathbf{0}" /> を立てれば、自動的に Theorem 7.3-1 の関係式と <InlineMath math="m" /> 個の制約条件が得られます。
            </p>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G = (g_1, \dots, g_m)^T" /> とおく。<InlineMath math="J_G(\boldsymbol{a})" /> の階数が <InlineMath math="m" /> であるから、変数の順序を入れ替えて、<InlineMath math="\boldsymbol{x} = (\tilde{\boldsymbol{x}}, \boldsymbol{y})" />（<InlineMath math="\tilde{\boldsymbol{x}} \in \mathbb{R}^{n-m}" />、<InlineMath math="\boldsymbol{y} \in \mathbb{R}^m" />）とし、<InlineMath math="\boldsymbol{y}" /> に関するヤコビ行列 <InlineMath math="G_{\boldsymbol{y}} = \dfrac{\partial G}{\partial \boldsymbol{y}}(\boldsymbol{a})" /> が正則であるとしてよい。<InlineMath math="G_{\tilde{\boldsymbol{x}}} = \dfrac{\partial G}{\partial \tilde{\boldsymbol{x}}}(\boldsymbol{a})" /> とおく。</p>
                <p className="mt-2">多変数の陰関数定理（Theorem 8.2-1）より、<InlineMath math="\boldsymbol{a} = (\tilde{\boldsymbol{a}}, \boldsymbol{b})" /> のとき、<InlineMath math="\tilde{\boldsymbol{a}}" /> の近傍で <InlineMath math="C^1" /> 級の写像 <InlineMath math="\boldsymbol{y} = \boldsymbol{\varphi}(\tilde{\boldsymbol{x}})" /> が存在して <InlineMath math="\boldsymbol{\varphi}(\tilde{\boldsymbol{a}}) = \boldsymbol{b}" />、<InlineMath math="G(\tilde{\boldsymbol{x}}, \boldsymbol{\varphi}(\tilde{\boldsymbol{x}})) = \boldsymbol{0}" /> となる。この恒等式を <InlineMath math="\tilde{\boldsymbol{x}}" /> で微分すると、連鎖律（Proposition 5.2-1）より <InlineMath math="G_{\tilde{\boldsymbol{x}}} + G_{\boldsymbol{y}}J_{\boldsymbol{\varphi}} = O" />、すなわち <InlineMath math="J_{\boldsymbol{\varphi}} = -G_{\boldsymbol{y}}^{-1}G_{\tilde{\boldsymbol{x}}}" /> である。</p>
                <p className="mt-2">点 <InlineMath math="(\tilde{\boldsymbol{x}}, \boldsymbol{\varphi}(\tilde{\boldsymbol{x}}))" /> は <InlineMath math="S" /> 上にあるから、<InlineMath math="F(\tilde{\boldsymbol{x}}) = f(\tilde{\boldsymbol{x}}, \boldsymbol{\varphi}(\tilde{\boldsymbol{x}}))" /> は <InlineMath math="\tilde{\boldsymbol{a}}" /> で（制約のない）極値をとる。Proposition 6.2-1 より <InlineMath math="\nabla F(\tilde{\boldsymbol{a}}) = \boldsymbol{0}" /> であり、連鎖律から <InlineMath math="\nabla_{\tilde{\boldsymbol{x}}}f + J_{\boldsymbol{\varphi}}^T\nabla_{\boldsymbol{y}}f = \boldsymbol{0}" /> を得る（すべて <InlineMath math="\boldsymbol{a}" /> での値）。</p>
                <p className="mt-2"><InlineMath math="G_{\boldsymbol{y}}" /> は正則であるから、<InlineMath math="\nabla_{\boldsymbol{y}}f = G_{\boldsymbol{y}}^T\boldsymbol{\lambda}" /> をみたす <InlineMath math="\boldsymbol{\lambda} = (\lambda_1, \dots, \lambda_m)^T" /> がただ1つ存在する。このとき</p>
                <BlockMath math="\nabla_{\tilde{\boldsymbol{x}}}f = -J_{\boldsymbol{\varphi}}^T\nabla_{\boldsymbol{y}}f = G_{\tilde{\boldsymbol{x}}}^TG_{\boldsymbol{y}}^{-T}G_{\boldsymbol{y}}^T\boldsymbol{\lambda} = G_{\tilde{\boldsymbol{x}}}^T\boldsymbol{\lambda}" />
                <p className="mt-2">である。したがって <InlineMath math="\displaystyle \nabla f(\boldsymbol{a}) = \begin{pmatrix}G_{\tilde{\boldsymbol{x}}}^T\boldsymbol{\lambda} \\ G_{\boldsymbol{y}}^T\boldsymbol{\lambda}\end{pmatrix} = J_G^T\boldsymbol{\lambda} = \sum_{j=1}^{m}\lambda_j\nabla g_j(\boldsymbol{a})" /> が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                複数の制約がある場合の具体例を2つ見ます。後者は、線形代数学で学んだ対称行列の固有値問題が、制約付き最適化として現れる例です。
            </p>

            <ContentBox type="example" title="Example 7.3-1 (2つの制約をもつ問題)">
                <p><InlineMath math="x + y + z = 1" />、<InlineMath math="x^2 + y^2 = 1" /> の下で <InlineMath math="f = z" /> の最大・最小を求める。第1の制約から <InlineMath math="z = 1 - (x + y)" /> であり、円周上で <InlineMath math="x + y" /> は <InlineMath math="-\sqrt{2}" /> から <InlineMath math="\sqrt{2}" /> まで動くので、<InlineMath math="z" /> の最大値は <InlineMath math="1 + \sqrt{2}" />、最小値は <InlineMath math="1 - \sqrt{2}" /> である。ラグランジュ条件 <InlineMath math="\nabla f = \lambda_1\nabla g_1 + \lambda_2\nabla g_2" /> すなわち <InlineMath math="(0, 0, 1) = \lambda_1(1, 1, 1) + \lambda_2(2x, 2y, 0)" /> から、<InlineMath math="\lambda_1 = 1" />、<InlineMath math="x = y" /> が得られ、確かに <InlineMath math="x = y = \pm\dfrac{1}{\sqrt{2}}" /> で極値をとる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.3-2 (二次形式の最大値と固有値)">
                <p><InlineMath math="A" /> を <InlineMath math="n" /> 次の実対称行列とし、単位球面 <InlineMath math="g(\boldsymbol{x}) = \|\boldsymbol{x}\|^2 - 1 = 0" /> の上で <InlineMath math="f(\boldsymbol{x}) = \boldsymbol{x}^TA\boldsymbol{x}" /> を最大化する。<InlineMath math="\nabla f = 2A\boldsymbol{x}" />、<InlineMath math="\nabla g = 2\boldsymbol{x} \neq \boldsymbol{0}" /> であるから、ラグランジュ条件は <InlineMath math="A\boldsymbol{x} = \lambda\boldsymbol{x}" /> となる。すなわち極値の候補は <InlineMath math="A" /> の固有ベクトルであり、そのとき <InlineMath math="f = \boldsymbol{x}^TA\boldsymbol{x} = \lambda\|\boldsymbol{x}\|^2 = \lambda" /> である。単位球面は有界閉集合なので最大値が存在し、それは <InlineMath math="A" /> の最大固有値に等しい（線形代数学のスペクトル定理（2-1 線形代数学II の Theorem 11.3-1）の証明の鍵になる事実である）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">制約の独立性</h2>

            <p>
                複数制約の場合にとくに注意すべきは、<strong>制約の正則性条件</strong>（勾配ベクトル群の線形独立性）です。これが満たされない点では、目的関数が実際に極値をとるにもかかわらず、ラグランジュの未定乗数法（の方程式系）が解を持たないことがあります。
            </p>

            <ContentBox type="remark" title="制約の正則性条件：ヤコビ行列の行がランク不足の場合の注意">
                <p>
                    制約条件 <InlineMath math="g_1 = 0, \dots, g_m = 0" /> のヤコビ行列
                </p>
                <BlockMath math="J_{\mathbf{g}} = \begin{pmatrix}
                \frac{\partial g_1}{\partial x_1} & \cdots & \frac{\partial g_1}{\partial x_n} \\
                \vdots & \ddots & \vdots \\
                \frac{\partial g_m}{\partial x_1} & \cdots & \frac{\partial g_m}{\partial x_n}
                \end{pmatrix}" />
                <p className="mt-2">
                    のランクが局所的に <InlineMath math="m" /> 未満となる場合（ベクトル <InlineMath math="\nabla g_1, \dots, \nabla g_m" /> が従属になってしまう点）特異点と呼ばれます。
                </p>
                <p className="mt-2">
                    例えば、立方体の一部や、円錐の頂点などの「尖った」図形上での最適化や、本質的に重複・矛盾を含んだ過剰な制約式を与えてしまった場合に起こります。
                    このような特異点において極値をとる場合、ラグランジュの未定乗数法から得られる連立方程式には解の保証がありません。
                </p>
                <p className="mt-2 text-red-600 dark:text-red-400 font-bold">
                    実用上の教訓：
                </p>
                <p>
                    ラグランジュの未定乗数法で極値を探索する際は、<InlineMath math="\nabla L = \mathbf{0}" /> の解を調べるだけでなく、<strong>制約の正則性が崩れる点（<InlineMath math="J_{\mathbf{g}}" /> がフルランクでない点）が制約集合 <InlineMath math="S" /> 上に存在するかどうかも別途チェックする</strong>構造的な配慮が必要です。真の極値はそのような特異点に隠れている可能性があります。
                </p>
            </ContentBox>

            <p>
                正則性が破れる場合の具体例も確かめておきます。
            </p>

            <ContentBox type="example" title="Example 7.3-3 (正則性が破れる例)">
                <p><InlineMath math="g_1 = x^2 + y^2 - z^2" />、<InlineMath math="g_2 = z" /> とすると、<InlineMath math="S = \{g_1 = g_2 = 0\}" /> は <InlineMath math="x^2 + y^2 = 0" />、<InlineMath math="z = 0" /> より原点のみである。<InlineMath math="f = x" /> は <InlineMath math="S" /> 上で（自明に）極値をとるが、原点では <InlineMath math="\nabla g_1 = \boldsymbol{0}" />、<InlineMath math="\nabla g_2 = (0, 0, 1)" /> であるから、<InlineMath math="\nabla f = (1, 0, 0)" /> は <InlineMath math="\nabla g_1" /> と <InlineMath math="\nabla g_2" /> の線形結合では書けない。勾配が線形独立でない点では、ラグランジュ条件は必要条件にならない。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「複数制約への拡張」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §7.4 では「縁付きヘッセ行列と2階の条件」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>複数の等式制約 <InlineMath math="g_1 = 0, \dots, g_m = 0" /> (<InlineMath math="m < n" />) の下での極値問題では、<InlineMath math="m" /> 個の未定乗数を導入する。</li>
                    <li>極値の必要条件は、目的関数の勾配が制約関数の勾配の線形結合で表されること。極値の候補点は <InlineMath math="L(\mathbf{x}, {\boldsymbol \lambda}) = f(\mathbf{x}) - \sum \lambda_j g_j(\mathbf{x})" /> の停留点として求まる。</li>
                    <li>複数制約の場合も、計算が正当化されるためには、極値候補点において制約の勾配ベクトルたち <InlineMath math="\nabla g_1, \dots, \nabla g_m" /> が線形独立（正則性条件）であることが必須である。</li>
                    <li>複数制約の場合も、勾配が線形独立であれば、陰関数定理によって制約を局所的に消去して、ラグランジュ条件を厳密に証明できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
